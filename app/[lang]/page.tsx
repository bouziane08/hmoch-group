import Link from "next/link";
import { content, email, ids, languages, names, type Lang } from "@/lib/content";

const wrap = "mx-auto max-w-5xl px-5";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = content[lang as Lang];

  return (
    <>
      <div className="bg-navy text-white">
        <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}>
          <a href="#" dir="ltr" className="text-xl font-semibold">HMOCH GROUP</a>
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

        <main className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-24`}>
          <div>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{t.title}</h1>
            <p className="mt-5 text-lg text-white/80">{t.intro}</p>
            <a href="#contact" className="mt-8 inline-block rounded bg-signal px-6 py-3 font-semibold text-navy">{t.cta}</a>
          </div>
          {/* طبقات الخدمات: البرمجيات والذكاء في الأعلى، والأمن هو الأساس */}
          <div className="flex flex-col-reverse gap-2">
            {t.services.map(([name], i) => (
              <a key={ids[i]} href={`#${ids[i]}`}
                 className={`rounded-sm border border-white/25 p-4 hover:bg-white/10 ${i === 0 ? "bg-teal font-semibold" : ""}`}>
                {name}
              </a>
            ))}
          </div>
        </main>
      </div>

      <section id="about" className={`${wrap} py-16`}>
        <h2 className="text-2xl font-semibold">{t.nav.about}</h2>
        <p className="mt-4 max-w-2xl text-lg">{t.about}</p>
      </section>

      <section id="services" className={`${wrap} pb-16`}>
        <h2 className="mb-6 text-2xl font-semibold">{t.nav.services}</h2>
        {t.services.map(([name, text], i) => (
          <section key={ids[i]} id={ids[i]} className="grid gap-2 border-t border-navy/20 py-6 md:grid-cols-3">
            <h3 className="text-lg font-semibold text-teal">{name}</h3>
            <p className="md:col-span-2">{text}</p>
          </section>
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
        <a href={`mailto:${email}`} className="mt-4 inline-block text-xl text-teal underline">{email}</a>
      </section>

      <footer className={`${wrap} border-t border-navy/20 py-6 text-sm`}>
        <span dir="ltr">© {new Date().getFullYear()} HMOCH GROUP</span>
      </footer>
    </>
  );
}
