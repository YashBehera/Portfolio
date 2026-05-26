import os
from PIL import Image

def optimize_image(filename):
    filepath = os.path.join("/Users/saratbehera/Yash'sPortfolio/public/assets", filename)
    if not os.path.exists(filepath):
        print(f"File {filename} does not exist.")
        return
    
    orig_size = os.path.getsize(filepath)
    print(f"Optimizing {filename} (original size: {orig_size / 1024:.2f} KB)...")
    
    try:
        # Open and save as true WebP
        img = Image.open(filepath)
        img.save(filepath, "WEBP", quality=80)
        new_size = os.path.getsize(filepath)
        reduction = (1 - new_size / orig_size) * 100 if orig_size > 0 else 0
        print(f"Successfully optimized {filename}:")
        print(f"  - New size: {new_size / 1024:.2f} KB")
        print(f"  - Size reduced by: {reduction:.1f}%\n")
    except Exception as e:
        print(f"Failed to optimize {filename}: {e}\n")

if __name__ == "__main__":
    targets = ["footer-mobile.webp", "about.webp", "work-experience.webp"]
    print("Starting image optimization script...")
    for t in targets:
        optimize_image(t)
    print("Image optimization completed.")
