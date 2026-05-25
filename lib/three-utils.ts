import * as THREE from "three";
import { THREE_CONFIG } from "./constants";

export class CinematicParticles {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private points: THREE.Points | null = null;
  private canvas: HTMLCanvasElement;
  private animationId: number | null = null;
  private startTime: number = Date.now();
  private mouseX: number = 0;
  private mouseY: number = 0;
  private targetMouseX: number = 0;
  private targetMouseY: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    this.camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      10000
    );
    this.camera.position.z = THREE_CONFIG.cameraDistance;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    this.initializeParticles();
    this.setupEventListeners();
    this.animate();
  }

  private initializeParticles() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(
      THREE_CONFIG.particleCount * 3
    );
    const colors = new Float32Array(
      THREE_CONFIG.particleCount * 3
    );

    for (let i = 0; i < THREE_CONFIG.particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * THREE_CONFIG.particlePositionRange;
      positions[i * 3 + 1] = (Math.random() - 0.5) * THREE_CONFIG.particlePositionRange;
      positions[i * 3 + 2] = (Math.random() - 0.5) * THREE_CONFIG.particlePositionRange;

      if (Math.random() > 0.5) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0.423;
        colors[i * 3 + 2] = 0.208;
      } else {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0.98;
        colors[i * 3 + 2] = 0.804;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geometry, material);
    this.scene.add(this.points);
  }

  private setupEventListeners() {
    const handleMouseMove = (event: MouseEvent) => {
      this.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      this.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", (event: TouchEvent) => {
      if (event.touches[0]) {
        const touch = event.touches[0];
        this.targetMouseX = (touch.clientX / window.innerWidth) * 2 - 1;
        this.targetMouseY = -(touch.clientY / window.innerHeight) * 2 + 1;
      }
    });
  }

  private animate = () => {
    this.animationId = requestAnimationFrame(this.animate);

    if (!this.points) return;

    const time = (Date.now() - this.startTime) * 0.001;

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    this.camera.position.x = this.mouseX * THREE_CONFIG.mouseInfluence;
    this.camera.position.y = this.mouseY * THREE_CONFIG.mouseInfluence;

    this.points.rotation.x = time * 0.05;
    this.points.rotation.y = time * 0.08;

    const positions = this.points.geometry.attributes.position
      .array as Float32Array;

    for (let i = 0; i < THREE_CONFIG.particleCount; i++) {
      const i3 = i * 3;

      const vx = Math.sin(time * 0.3 + i * 0.5) * 0.5;
      const vy = Math.cos(time * 0.4 + i * 0.3) * 0.5;
      const vz = Math.sin(time * 0.2 + i * 0.7) * 0.3;

      positions[i3] += vx;
      positions[i3 + 1] += vy;
      positions[i3 + 2] += vz;

      if (Math.abs(positions[i3]) > THREE_CONFIG.particlePositionRange) {
        positions[i3] *= -0.5;
      }
      if (Math.abs(positions[i3 + 1]) > THREE_CONFIG.particlePositionRange) {
        positions[i3 + 1] *= -0.5;
      }
      if (Math.abs(positions[i3 + 2]) > THREE_CONFIG.particlePositionRange) {
        positions[i3 + 2] *= -0.5;
      }
    }

    this.points.geometry.attributes.position.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  };

  public resize = () => {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  public dispose() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    if (this.points) {
      this.points.geometry.dispose();
      (this.points.material as THREE.Material).dispose();
    }

    this.renderer.dispose();
  }

  public fadeIn(duration: number = 400) {
    if (this.points && this.points.material instanceof THREE.PointsMaterial) {
      this.points.material.opacity = 0;
      const startTime = Date.now();
      const material = this.points.material;

      const fade = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        material.opacity = 0.6 * progress;

        if (progress < 1) {
          requestAnimationFrame(fade);
        }
      };

      fade();
    }
  }
}
