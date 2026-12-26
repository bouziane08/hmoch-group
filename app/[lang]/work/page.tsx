import Link from "next/link";
import type { Lang } from "@/lib/content";
import { extra } from "@/lib/extra";

export default async function Work({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = extra[lang];
  const items = [
    [`/${lang}`, "HMOCH GROUP", t.site],
    [`/${lang}/demo/restaurant`, t.demos.restaurant[0], t.sample],
    [`/${lang}/demo/clinic`, t.demos.clinic[0], t.sample],
  ];
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <Link href={`/${lang}`} className="text-teal underline">HMOCH GROUP</Link>
      <h1 className="my-6 text-3xl font-semibold">{t.work}</h1>
      {items.map(([href, name, note]) => (
        <Link key={href} href={href} className="block border-t border-navy/20 py-5">
          <b className="text-lg">{name}</b><br />{note}
        </Link>
      ))}
    </main>
  );
}
