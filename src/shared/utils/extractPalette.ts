import type { ThemePalette } from '../../data/themes';

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return [h * 360, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hn < 60) [r, g, b] = [c, x, 0];
  else if (hn < 120) [r, g, b] = [x, c, 0];
  else if (hn < 180) [r, g, b] = [0, c, x];
  else if (hn < 240) [r, g, b] = [0, x, c];
  else if (hn < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

/**
 * Extracts a 5-color Hyprland/Matugen-inspired palette from an image URL.
 */
export async function extractPaletteFromImage(
  imageUrl: string,
  baseTheme: ThemePalette,
  label = 'Custom Wallpaper'
): Promise<ThemePalette> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(baseTheme);
          return;
        }

        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        // Build a 36-bin (10 deg) dominant-hue histogram weighted by pixel area & saturation
        let totalR = 0;
        let totalG = 0;
        let totalB = 0;
        let count = 0;
        const binWeights = new Float64Array(36);
        const binHueSum = new Float64Array(36);
        const binSatSum = new Float64Array(36);

        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 128) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          totalR += r;
          totalG += g;
          totalB += b;
          count++;

          const [h, s, l] = rgbToHsl(r, g, b);
          if (l <= 12 || l >= 94 || s <= 10) continue;

          // Favor dominant color families over tiny hyper-saturated outliers
          const weight = (0.45 + (s / 100) * 0.55) * (1 - Math.abs(l - 58) / 100);
          const bin = Math.floor(((h % 360) + 360) % 360 / 10) % 36;
          binWeights[bin] += weight;
          binHueSum[bin] += h * weight;
          binSatSum[bin] += s * weight;
        }

        const avgR = count ? totalR / count : 30;
        const avgG = count ? totalG / count : 45;
        const avgB = count ? totalB / count : 38;
        const [avgH, avgS] = rgbToHsl(avgR, avgG, avgB);

        let bestBin = -1;
        let bestBinWeight = 0;
        for (let b = 0; b < 36; b++) {
          if (binWeights[b] > bestBinWeight) {
            bestBinWeight = binWeights[b];
            bestBin = b;
          }
        }

        const hue = bestBin >= 0 ? binHueSum[bestBin] / bestBinWeight : avgH;
        const rawSat = bestBin >= 0 ? binSatSum[bestBin] / bestBinWeight : avgS;
        const sat = Math.max(24, Math.min(64, rawSat));

        const ink = hslToHex(hue, Math.min(35, sat * 0.65), 8);
        const deep = hslToHex(hue, Math.min(40, sat * 0.75), 19);
        const mid = hslToHex(hue, Math.min(50, sat * 0.85), 42);
        const accent = hslToHex(hue, Math.max(42, sat), 70);
        const surface = hslToHex(hue, Math.min(45, sat * 0.7), 91);

        resolve({
          ...baseTheme,
          id: `custom-${Date.now()}`,
          name: label,
          author: 'Wallpaper Sync',
          swatches: [ink, deep, mid, accent, surface],
          glowPrimary: accent,
          glowSecondary: mid,
        });
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => reject(new Error('Failed to load image for color extraction'));
    img.src = imageUrl;
  });
}
