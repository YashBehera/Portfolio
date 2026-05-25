import * as THREE from "three";

const COLS = 96;
const ROWS = 54;
const N    = COLS * ROWS; // 5,184 particles

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ── Exported helper (used by VideoShatter.tsx) ────────────────────────────────
export function waitForVideoReady(video: HTMLVideoElement): Promise<void> {
  if (video.readyState >= 2) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => resolve();
    video.addEventListener("canplay",    done, { once: true });
    video.addEventListener("loadeddata", done, { once: true });
    setTimeout(done, 5000);
  });
}

// ── Main class ────────────────────────────────────────────────────────────────
export class VideoShatterEffect {
  private scene:    THREE.Scene;
  private camera:   THREE.OrthographicCamera;
  private renderer: THREE.WebGLRenderer;
  private points:   THREE.Points | null = null;
  private raf:      number | null = null;

  private origPos:    Float32Array = new Float32Array(N * 3);
  private scatterPos: Float32Array = new Float32Array(N * 3);
  private phases:     Float32Array = new Float32Array(N);
  private velocities: Float32Array = new Float32Array(N);

  private videoTex: THREE.VideoTexture | null = null;

  private _progress = 0;
  public  isReady   = false;
  private W = 0;
  private H = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();

    // Camera and renderer are sized in init() once we know the real dimensions
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    this.camera.position.z = 10;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);

    // Measure true canvas display size (CSS) and set everything up
    this.syncSize();
    this.buildScatter();
    this.startRAF();
  }

  // ── syncSize: reads the *displayed* pixel size of the canvas element ────────
  //   The canvas CSS is width:100%/height:100% inside a 100vh sticky div.
  //   We must match the renderer pixel buffer to that display size.
  private syncSize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.W = rect.width  || window.innerWidth;
    this.H = rect.height || window.innerHeight;

    this.camera.left   = -this.W / 2;
    this.camera.right  =  this.W / 2;
    this.camera.top    =  this.H / 2;
    this.camera.bottom = -this.H / 2;
    this.camera.updateProjectionMatrix();

    const dpr = Math.min(window.devicePixelRatio, 2);
    // setSize with updateStyle=false so canvas CSS size (100%) controls display
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(this.W, this.H, false);
  }

  // ── Grid + scatter pre-computation ───────────────────────────────────────────
  private buildScatter(): void {
    const { W, H } = this;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const i  = row * COLS + col;
        const i3 = i * 3;

        this.origPos[i3]     = ((col + 0.5) / COLS - 0.5) * W;
        this.origPos[i3 + 1] = (0.5 - (row + 0.5) / ROWS) * H;
        this.origPos[i3 + 2] = 0;

        const angle  = Math.random() * Math.PI * 2;
        const radius = (0.6 + Math.random() * 1.0) * Math.max(W, H) * 1.3;
        this.scatterPos[i3]     = Math.cos(angle) * radius;
        this.scatterPos[i3 + 1] = Math.sin(angle) * radius;
        this.scatterPos[i3 + 2] = 0;

        this.phases[i]     = Math.random() * Math.PI * 2;
        // Zero velocity spread: they all move outwards perfectly in sync
        this.velocities[i] = 1.0;
      }
    }
  }

  // ── Build Three.js Points geometry from a color Float32Array ─────────────────
  private buildGeometry(colors: Float32Array): void {
    if (this.points) {
      this.scene.remove(this.points);
      this.points.geometry.dispose();
      (this.points.material as THREE.Material).dispose();
    }

    const positions = this.origPos.slice(); // writable copy mutated per frame

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aOriginalPos", new THREE.BufferAttribute(this.origPos, 3));
    geo.setAttribute("color",    new THREE.BufferAttribute(colors, 3)); // kept for fallback

    const dpr = this.renderer.getPixelRatio();
    const cellW = this.W / COLS;
    const cellH = this.H / ROWS;
    const maxCell = Math.max(cellW, cellH);

    const uniforms = {
      uVideo: { value: this.videoTex },
      uScreenSize: { value: new THREE.Vector2(this.W, this.H) },
      uCrop: { value: new THREE.Vector4(0, 0, 1, 1) },
      uCellSize: { value: new THREE.Vector2(cellW + 1, cellH + 1) },
      uPointSize: { value: Math.ceil(maxCell) + 1 },
      uDpr: { value: dpr },
      uOpacity: { value: 1.0 }
    };

    const vertexShader = `
      uniform float uPointSize;
      uniform float uDpr;
      attribute vec3 aOriginalPos;
      varying vec2 vOriginalPos;

      void main() {
          vOriginalPos = aOriginalPos.xy;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = uPointSize * uDpr;
      }
    `;

    const fragmentShader = `
      uniform sampler2D uVideo;
      uniform vec2 uScreenSize;
      uniform vec4 uCrop;
      uniform float uOpacity;
      uniform float uPointSize;
      uniform vec2 uCellSize;

      varying vec2 vOriginalPos;

      void main() {
          // Discard pixels outside the rectangular cell size
          vec2 offset = abs(gl_PointCoord - 0.5);
          vec2 pixelOffset = offset * uPointSize;
          if (pixelOffset.x > uCellSize.x * 0.5 || pixelOffset.y > uCellSize.y * 0.5) {
              discard;
          }

          vec2 screenUV = (vOriginalPos / uScreenSize) + vec2(0.5);
          vec2 pointOffset = gl_PointCoord - vec2(0.5);
          pointOffset.y = -pointOffset.y; // flip Y
          
          vec2 finalScreenUV = screenUV + pointOffset * (uPointSize / uScreenSize);
          
          vec2 videoUV = vec2(
              uCrop.x + finalScreenUV.x * uCrop.z,
              uCrop.y + finalScreenUV.y * uCrop.w
          );
          
          vec4 texColor = texture2D(uVideo, videoUV);
          gl_FragColor = vec4(texColor.rgb, uOpacity);
      }
    `;

    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
    });

    this.points = new THREE.Points(geo, mat);
    this.scene.add(this.points);
    this.isReady = true;
  }

  private video: HTMLVideoElement | null = null;

  // ── Sample one video frame → per-particle colors ──────────────────────────────
  public async initFromVideo(video: HTMLVideoElement): Promise<void> {
    this.video = video;
    try {
      this.videoTex = new THREE.VideoTexture(video);
      this.videoTex.minFilter = THREE.LinearFilter;
      this.videoTex.magFilter = THREE.LinearFilter;
      this.videoTex.format = THREE.RGBAFormat;

      // Initial geometry with empty colors
      this.buildGeometry(new Float32Array(N * 3));
      this.sampleVideoFrame(); // grab first frame to set up uCrop
    } catch (e: any) {
      console.warn("VideoShatter: failed to initialize video sampling.", e);
      const errEl = document.getElementById('debug-error');
      if (errEl) errEl.innerText = "initFromVideo: " + e.message;
      this.buildFallbackGeometry();
    }
  }

  private sampleVideoFrame(): void {
    if (!this.video || !this.points) return;

    try {
      const vw = this.video.videoWidth || 1920;
      const vh = this.video.videoHeight || 1080;
      const videoRatio  = vw / vh;
      const screenRatio = (this.W || 1920) / (this.H || 1080);

      let sx = 0, sy = 0, sw = vw, sh = vh;
      if (videoRatio > screenRatio) {
        sw = vh * screenRatio;
        sx = (vw - sw) / 2;
      } else {
        sh = vw / screenRatio;
        sy = (vh - sh) / 2;
      }

      const uvX = sx / vw;
      const uvY = (vh - sy - sh) / vh; // Invert Y because WebGL texture 0 is bottom
      const uvW = sw / vw;
      const uvH = sh / vh;

      const mat = this.points.material as THREE.ShaderMaterial;
      if (mat && mat.uniforms && mat.uniforms.uCrop) {
        mat.uniforms.uCrop.value.set(uvX, uvY, uvW, uvH);
      }
    } catch (e: any) {
      const errEl = document.getElementById('debug-error');
      if (errEl) errEl.innerText = "sampleVideoFrame: " + e.message;
    }
  }

  private buildFallbackGeometry(): void {
    const colors = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const i3 = i * 3, warm = Math.random() > 0.5;
      colors[i3] = 1; colors[i3 + 1] = warm ? 0.42 : 0.98; colors[i3 + 2] = warm ? 0.21 : 0.80;
    }
    this.buildGeometry(colors);
  }

  // ── Scroll progress setter ────────────────────────────────────────────────────
  public setProgress(p: number): void {
    this._progress = Math.max(0, Math.min(1, p));
  }

  // ── RAF loop ──────────────────────────────────────────────────────────────────
  private startRAF(): void {
    const tick = () => {
      this.raf = requestAnimationFrame(tick);
      if (this.points && this.isReady) this.updateParticles();
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  private updateParticles(): void {
    const p      = this._progress;
    const posArr = this.points!.geometry.attributes.position.array as Float32Array;
    const mat = this.points!.material as THREE.ShaderMaterial;

    const cellW = this.W / COLS;
    const cellH = this.H / ROWS;
    
    // We want a visible gap of ~3 CSS pixels for this density grid
    const targetW = Math.max(1.5, cellW - 3.0);
    const targetH = Math.max(1.5, cellH - 3.0);

    if (p <= 0.10) {
      // ── Phase 0: Solid grid matching video exactly ─────────────────────────
      this.sampleVideoFrame(); // Continuously sync crop
      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        posArr[i3]     = this.origPos[i3];
        posArr[i3 + 1] = this.origPos[i3 + 1];
        posArr[i3 + 2] = 0;
      }
      if (mat.uniforms) {
        mat.uniforms.uCellSize.value.set(cellW + 1, cellH + 1);
        mat.uniforms.uPointSize.value = Math.ceil(Math.max(cellW + 1, cellH + 1));
        mat.uniforms.uOpacity.value = 1.0;
      }

    } else if (p <= 0.20) {
      // ── Phase 1: Grid lines appear (particles shrink, stay in place) ───────
      this.sampleVideoFrame();

      const sizeProgress = (p - 0.10) / 0.10; // 0.0 to 1.0
      const sizeEase = easeInOutCubic(sizeProgress);
      if (mat.uniforms) {
        const currentW = (cellW + 1) - ((cellW + 1) - targetW) * sizeEase;
        const currentH = (cellH + 1) - ((cellH + 1) - targetH) * sizeEase;
        mat.uniforms.uCellSize.value.set(currentW, currentH);
        mat.uniforms.uPointSize.value = Math.ceil(Math.max(currentW, currentH));
        mat.uniforms.uOpacity.value = 1.0;
      }

      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        posArr[i3]     = this.origPos[i3];
        posArr[i3 + 1] = this.origPos[i3 + 1];
        posArr[i3 + 2] = 0;
      }

    } else if (p <= 0.78) {
      // ── Phase 2: Smooth Scatter ─────────────────────────────────────────────
      if (mat.uniforms) {
        mat.uniforms.uCellSize.value.set(targetW, targetH);
        mat.uniforms.uPointSize.value = Math.ceil(Math.max(targetW, targetH));
        mat.uniforms.uOpacity.value = 1.0;
      }

      const raw = (p - 0.20) / 0.58; // 0.0 to 1.0
      for (let i = 0; i < N; i++) {
        const i3  = i * 3;
        const vel = this.velocities[i];
        
        const pt = Math.min(1, raw * vel);
        const et = easeInOutCubic(pt);
        const tx = 0;
        const ty = 0;

        posArr[i3]     = this.origPos[i3]     + (this.scatterPos[i3]     - this.origPos[i3])     * et + tx;
        posArr[i3 + 1] = this.origPos[i3 + 1] + (this.scatterPos[i3 + 1] - this.origPos[i3 + 1]) * et + ty;
        posArr[i3 + 2] = 0;
      }

    } else {
      // ── Phase 3: Fade out ──────────────────────────────────────────────────
      const ft = (p - 0.78) / 0.22;
      if (mat.uniforms) {
        mat.uniforms.uCellSize.value.set(targetW, targetH);
        mat.uniforms.uPointSize.value = Math.ceil(Math.max(targetW, targetH));
        mat.uniforms.uOpacity.value = Math.max(0, 1 - easeInOutCubic(ft));
      }

      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        posArr[i3]     = this.scatterPos[i3];
        posArr[i3 + 1] = this.scatterPos[i3 + 1];
        posArr[i3 + 2] = 0;
      }
    }
    this.points!.geometry.attributes.position.needsUpdate = true;
  }

  // ── Resize ────────────────────────────────────────────────────────────────────
  public resize(): void {
    this.syncSize();
    this.buildScatter();
    // If geometry already exists, update particle size to match new cell size
    if (this.points) {
      const dpr = this.renderer.getPixelRatio();
      const cellPx = Math.ceil(Math.max(this.W / COLS, this.H / ROWS) * dpr) + 2;
      (this.points.material as THREE.PointsMaterial).size = cellPx;
      // Reset positions to origin grid with new dimensions
      const posArr = this.points.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < N; i++) {
        const i3 = i * 3;
        posArr[i3]     = this.origPos[i3];
        posArr[i3 + 1] = this.origPos[i3 + 1];
        posArr[i3 + 2] = 0;
      }
      this.points.geometry.attributes.position.needsUpdate = true;
    }
  }

  // ── Cleanup ───────────────────────────────────────────────────────────────────
  public dispose(): void {
    if (this.raf !== null) { cancelAnimationFrame(this.raf); this.raf = null; }
    if (this.points) {
      this.scene.remove(this.points);
      this.points.geometry.dispose();
      (this.points.material as THREE.Material).dispose();
    }
    this.renderer.dispose();
  }
}
