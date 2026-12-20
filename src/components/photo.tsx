import { hasMedia } from "@/lib/media";
import { MissingMedia } from "./missing-media";

type Props = { name: string; width: number; height: number; alt: string };

/** A photo from public/media, as WebP where that file exists, cropped to the given shape. */
export function Photo({ name, width, height, alt }: Props) {
  if (!hasMedia(`${name}.jpg`)) return <MissingMedia width={width} height={height} />;
  return (
    <picture>
      {hasMedia(`${name}.webp`) && <source type="image/webp" srcSet={`/media/${name}.webp`} />}
      <img
        src={`/media/${name}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="block h-auto w-full object-cover"
        style={{ aspectRatio: `${width} / ${height}` }}
      />
    </picture>
  );
}
