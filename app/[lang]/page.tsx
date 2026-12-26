import Link from "next/link";
import { content, email, whatsapp, languages, names, type Lang } from "@/lib/content";
import { divisions, hero, statusNames, type Status } from "@/lib/divisions";
import { extra } from "@/lib/extra";

const wrap = "mx-auto max-w-5xl px-5";
const badge: Record<Status, string> = {
  now: "bg-signal text-navy",
  dev: "bg-teal text-white",
  future: "border border-current",
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = content[lang];

  return (
    <>
      <div className="hero bg-navy text-white">
        <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}>
          <a href="#" dir="ltr" className="text-xl font-semibold tracking-wide"><img src="/logo.svg" alt="" className="me-2 inline h-8 w-8" />HMOCH GROUP</a>
          <nav className="flex flex-wrap gap-5">
            {Object.entries(t.nav).map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-signal">{label}</a>
            ))}
          </nav>
          <div className="flex gap-3 text-sm">
            {languages.map((l) => (
              <Link key={l} href={`/${l}`} lang={l} className={l === lang ? "text-signal underline" : ""}>{names[l]}</Link>
            ))}
          </div>
        </header>
        <main className={`${wrap} py-20`}>
          <h1 className="text-4xl font-semibold leading-tight md:text-6xl">{t.title}</h1>
          <p className="mt-5 text-xl">{hero[lang].line}</p>
          <p className="mt-2 text-white/75">{hero[lang].intro}</p>
          <a href="#contact" className="mt-8 inline-block rounded bg-signal px-6 py-3 font-semibold text-navy">{t.cta}</a>
        </main>
      </div>

      <section id="about" className={`${wrap} py-16`}>
        <h2 className="text-2xl font-semibold">{t.nav.about}</h2>
        <p className="mt-4 max-w-2xl text-lg">{t.about}</p>
      </section>

      <section id="services" className={`${wrap} pb-16`}>
        <h2 className="mb-6 text-2xl font-semibold">{t.nav.services}</h2>
        {divisions.map((d) => (
          <article key={d.id} className="grid gap-2 border-t border-navy/20 py-6 md:grid-cols-3">
            <div>
              <h3 dir="ltr" className="text-lg font-semibold text-teal rtl:text-right"><Link href={`/${lang}/services/${d.id}`} className="underline">{d.name}</Link></h3>
              <span className={`mt-2 inline-block rounded px-2 py-0.5 text-sm ${badge[d.status]}`}>
                {statusNames[lang][d.status]}
              </span>
            </div>
            <p className="md:col-span-2">{d.text[lang]}</p>
          </article>
        ))}
      </section>

      <section id="rd" className="bg-white py-16">
        <div className={wrap}>
          <h2 className="text-2xl font-semibold">{t.nav.rd}</h2>
          <p className="mt-4 max-w-2xl text-lg">{t.rd}</p>
        </div>
      </section>

      <section id="contact" className={`${wrap} py-16`}>
        <h2 className="text-2xl font-semibold">{t.nav.contact}</h2>
        <p className="mt-4">{t.contact}</p>
        <a href={`mailto:${email}`} className="mt-4 inline-block break-all text-xl text-teal underline">{email}</a>
<a href={`https://wa.me/${whatsapp}`} className="mt-4 block w-fit rounded bg-teal px-6 py-3 font-semibold text-white">WhatsApp</a>
      </section>

      <footer className={`${wrap} border-t border-navy/20 py-6 text-sm`}>
        <span dir="ltr">© {new Date().getFullYear()} HMOCH GROUP</span><Link href={`/${lang}/work`} className="ms-5 underline">{extra[lang].work}</Link><Link href={`/${lang}/privacy`} className="ms-5 underline">{extra[lang].privacy}</Link>
      </footer>
    </>
  );
}
