import { decode } from "blurhash";

export function decodeBlurHash(
  blurHash: string,
  width: number = 32,
  height: number = 32
): string | undefined {
  if (!blurHash) return undefined;

  try {
    const pixels = decode(blurHash, width, height);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const imageData = ctx.createImageData(width, height);
    imageData.data.set(pixels);
    ctx.putImageData(imageData, 0, 0);

    return canvas.toDataURL();
  } catch (error) {
    console.error("Error decoding blurhash:", error);
    return undefined;
  }
}
