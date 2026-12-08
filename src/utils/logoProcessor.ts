export async function processTransparentLogo(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Remove white/off-white background (alpha matte chroma key)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // If pixel is very bright / near white (> 235), make it transparent
        if (r > 235 && g > 235 && b > 235) {
          // calculate softness
          const brightness = (r + g + b) / 3;
          const alphaFactor = Math.max(0, (255 - brightness) / 20); // fade out near white
          data[i + 3] = Math.min(data[i + 3], alphaFactor * 255);
        } else if (r > 215 && g > 215 && b > 215) {
          // Smooth transition for light greys/off-whites
          const maxVal = Math.max(r, g, b);
          const alpha = 255 - (maxVal - 215) * 6;
          data[i + 3] = Math.min(data[i + 3], Math.max(0, alpha));
        }
      }

      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
