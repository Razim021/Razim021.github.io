import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { FigureNumber } from "@/components/figure";
import { site } from "@/content/site";

export const metadata = { title: `${site.notFound.title} — ${site.name}` };

export default function NotFound() {
  return (
    <main id="main" className="wide flex min-h-[60svh] flex-col items-start justify-center gap-8">
      <h1 className="font-serif text-article">
        <span className="mb-4 block leading-none"><FigureNumber number={404} /></span>
        {site.notFound.title}
      </h1>
      <Link href="/" className="slide-line text-cobalt">
        <Arrow back />
        {site.notFound.home}
      </Link>
    </main>
  );
}
