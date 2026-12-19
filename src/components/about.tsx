import type { site } from "@/content/site";
import { hasMedia } from "@/lib/media";
import { FigureNumber } from "./figure";
import { MissingMedia } from "./missing-media";

type Props = Omit<typeof site.about, "title"> & { number: number };

/** Text with the portrait beside it (in the right margin from lg). On phones the portrait comes first. */
export function About({ text, photo, tools, number }: Props) {
  const size = { width: 188, height: 235 };
  return (
    <div className="mt-4 space-y-6 sm:flex sm:flex-row-reverse sm:justify-end sm:gap-8 sm:space-y-0 lg:col-span-2 lg:col-start-2 lg:mt-0">
      <figure className="flex items-end gap-4 sm:mt-1.75 sm:block sm:w-47 sm:shrink-0">
        <div className="w-47 shrink-0 overflow-hidden rounded-frame border border-hairline">
          {hasMedia(`${photo.name}.jpg`) ? (
            <picture>
              {hasMedia(`${photo.name}.webp`) && <source type="image/webp" srcSet={`/media/${photo.name}.webp`} />}
              <img
                src={`/media/${photo.name}.jpg`}
                alt={photo.alt}
                {...size}
                loading="lazy"
                className="block aspect-4/5 h-auto w-full object-cover"
              />
            </picture>
          ) : (
            <MissingMedia {...size} />
          )}
        </div>
        <figcaption className="text-balance text-note text-secondary sm:mt-2">
          <FigureNumber number={number} /> {photo.caption}
        </figcaption>
      </figure>

      <div className="max-w-text sm:self-baseline">
        <p>{text}</p>
        <dl className="mt-6 space-y-2 font-mono text-small">
          {tools.map(({ label, items }) => (
            <div key={label} className="grid grid-cols-[6.25rem_1fr] sm:grid-cols-[9.5rem_1fr]">
              <dt className="text-secondary">{label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-4">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
