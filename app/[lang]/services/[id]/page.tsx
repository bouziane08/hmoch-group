import Link from "next/link";
import { notFound } from "next/navigation";
import { content, email, languages, names, whatsapp, type Lang } from "@/lib/content";
import { divisions, statusNames } from "@/lib/divisions";
import { details, labels } from "@/lib/details";
import { extra } from "@/lib/extra";

export const dynamicParams = false;
export const generateStaticParams = () => divisions.map((d) => ({ id: d.id }));

type Props = { params: Promise<{ lang: string; id: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, id } = await params;
  const d = divisions.find((x) => x.id === id);
  return { title: `${d?.name} | HMOCH GROUP`, description: d?.text[lang as Lang] };
}

export default async function Division({ params }: Props) {
  const p = await params;
  const lang = p.lang as Lang;
  const d = divisions.find((x) => x.id === p.id);
  if (!d) notFound();
  const l = labels[lang];

  return (
    <>
      <div className="hero bg-navy text-white">
        <div className="mx-auto max-w-3xl px-5 py-5">
          <header className="flex flex-wrap justify-between gap-3">
            <Link href={`/${lang}`} dir="ltr" className="text-xl font-semibold">HMOCH GROUP</Link>
            <div className="flex gap-3 text-sm">
              {languages.map((x) => (
                <Link key={x} href={`/${x}/services/${d.id}`} className={x === lang ? "text-signal underline" : ""}>{names[x]}</Link>
              ))}
            </div>
          </header>
          <h1 dir="ltr" className="mt-14 text-3xl font-semibold rtl:text-right">{d.name}</h1>
          <p className="mt-3 inline-block rounded border border-signal px-3 py-1 text-signal">{statusNames[lang][d.status]}</p>
          <p className="my-6 text-lg">{d.text[lang]}</p>
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h2 className="text-2xl font-semibold">{l[d.status]}</h2>
        <ul className="mt-4">
          {details[d.id][lang].map((item) => (
            <li key={item} className="border-t border-navy/20 py-4">{item}</li>
          ))}
        </ul>
{d.id === "software" && (<div className="mt-8"><h2 className="text-2xl font-semibold">{extra[lang].packages}</h2>{extra[lang].plans.map(([n, x]) => (<p key={n} className="mt-4 rounded border border-navy/20 p-4"><b>{n}</b><br />{x}</p>))}<p className="mt-3">{extra[lang].quote}</p><Link href={`/${lang}/work`} className="text-teal underline">{extra[lang].work}</Link></div>)}
        {d.status === "now" ? (
          <div className="mt-8">
            <p>{content[lang].contact}</p>
            <a href={`https://wa.me/${whatsapp}`} className="mt-3 inline-block rounded bg-teal px-6 py-3 font-semibold text-white">WhatsApp</a>
            <a href={`mailto:${email}`} className="mt-3 block break-all text-teal underline">{email}</a>
          </div>
        ) : (
          <p className="mt-8 font-semibold">{l.soon}</p>
        )}
        <Link href={`/${lang}#services`} className="mt-10 inline-block text-teal underline">{l.back}</Link>
      </main>
    </>
  );
}
