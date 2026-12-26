import Link from "next/link";
import type { Lang } from "@/lib/content";
import { extra } from "@/lib/extra";

export const dynamicParams = false;
export const generateStaticParams = () => [{ type: "restaurant" }, { type: "clinic" }];

export default async function Demo({ params }: { params: Promise<{ lang: string; type: string }> }) {
  const p = await params;
  const t = extra[p.lang as Lang];
  const food = p.type === "restaurant";
  const [name, line, heading, ...items] = t.demos[food ? "restaurant" : "clinic"];
  return (
    <main>
      <Link href={`/${p.lang}/work`} className="block bg-signal p-3 text-center text-navy">{t.sample} · HMOCH GROUP</Link>
      <div className={`${food ? "bg-[#7c2d12]" : "bg-[#075985]"} px-5 py-20 text-center text-white`}>
        <h1 className="text-4xl font-semibold">{name}</h1>
        <p className="mt-3 text-lg">{line}</p>
        <img src={`/art/${p.type}.svg`} alt="" className="mx-auto mt-6 h-48" />
      </div>
      <section className="mx-auto max-w-xl px-5 py-10">
        <h2 className="text-2xl font-semibold">{heading}</h2>
        {items.map((i) => <p key={i} className="border-t border-navy/20 py-4">{i}</p>)}
      </section>
    </main>
  );
}
