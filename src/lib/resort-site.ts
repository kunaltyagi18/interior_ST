import cloudinaryMedia from "./cloudinary-media.json";

export const brand = "ST Residence";

const media: Readonly<Partial<Record<string, string>>> = cloudinaryMedia;

export function localDemoAsset(filename: string) {
  return `/demo/imagery/${filename}`;
}

export function demoAsset(filename: string) {
  return media[filename] ?? localDemoAsset(filename);
}

export const brandIcon = demoAsset("st-residence-icon.png");

export function demoImage(name: string, width?: number) {
  return demoImageUrl(`${name}.webp`, width);
}

function demoImageUrl(filename: string, width?: number) {
  const url = demoAsset(filename);
  const transform = width ? `f_auto,q_auto,c_limit,w_${width}` : "f_auto,q_auto";
  return url.replace("/image/upload/", `/image/upload/${transform}/`);
}

export function demoImageSet(name: string, widths: readonly number[] = [480, 960, 1440]) {
  const filename = `${name}.webp`;
  return media[filename]
    ? widths.map((width) => `${demoImageUrl(filename, width)} ${width}w`).join(", ")
    : undefined;
}
