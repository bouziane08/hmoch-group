import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { content, email, languages, names, whatsapp, type Lang } from "@/lib/content";
import { divisions, hero, statusNames } from "@/lib/divisions";
import { extra } from "@/lib/extra";
import { home } from "@/lib/home";

const wrap = "mx-auto max-w-5xl px-5";
const h2 = "mb-8 text-3xl font-semibold";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = content[lang], x = extra[lang], h = home[lang];
  const links = Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id === "rd" ? "how" : id}`} className="hover:text-signal">{id === "rd" ? h.how : label}</a>);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-navy text-white">
        <div className={`${wrap} flex items-center justify-between gap-3 py-3`}>
          <a href="#" dir="ltr" className="flex items-center gap-2 font-semibold"><img src="/logo.svg" alt="" className="h-8 w-8" />HMOCH GROUP</a>
          <nav className="hidden gap-6 md:flex">{links}</nav>
          <details className="relative">
            <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
            <div className="absolute end-0 top-10 flex w-52 flex-col gap-3 rounded-lg border border-white/15 bg-navy p-4">
              {links}
              <hr className="border-white/15" />
              {languages.map((l) => <Link key={l} href={`/${l}`} lang={l} className={l === lang ? "text-signal" : ""}>{names[l]}</Link>)}
            </div>
          </details>
        </div>
      </header>

      <div className="hero bg-navy text-white">
        <div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2`}>
          <div>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{t.title}</h1>
            <p className="mt-5 text-lg text-white/80">{hero[lang].line}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-lg bg-signal px-6 py-3 font-semibold text-navy">{h.form}</a>
              <Link href={`/${lang}/work`} className="rounded-lg border border-white/40 px-6 py-3">{x.work}</Link>
            </div>
          </div>
          {/* طبقات تقنية مرسومة */}
          <svg viewBox="0 0 360 300" className="floating mx-auto w-full max-w-sm" aria-hidden="true">
            {[190, 130, 70].map((y, i) => (
              <g key={y}>
                <path d={`M20 ${y}l160 60v18L20 ${y + 18}z`} fill="#0a4f4b" />
                <path d={`M340 ${y}l-160 60v18l160-60z`} fill="#0f766e" />
                <path d={`M180 ${y - 60}l160 60-160 60-160-60z`} fill={i === 2 ? "#f2b134" : "#17496b"} stroke="#7dd3c8" />
              </g>
            ))}
            <path d="M180 38l32 12v22c0 18-14 28-32 36-18-8-32-18-32-36V50z" fill="#0b2d45" />
            <path d="M165 71l11 11 21-22" fill="none" stroke="#f2b134" strokeWidth="6" />
          </svg>
        </div>
      </div>

      <section id="about" className={`${wrap} py-16`}>
        <h2 className={h2}>{t.nav.about}</h2>
        <p className="max-w-2xl text-xl">{t.about}</p>
      </section>

      <section id="services" className={`${wrap} pb-16`}>
        <h2 className={h2}>{t.nav.services}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((d) => (
            <Link key={d.id} href={`/${lang}/services/${d.id}`} className={`rounded-xl border p-5 hover:border-teal ${d.status === "now" ? "border-teal bg-navy text-white sm:col-span-2" : "border-navy/15 bg-white"}`}>
              <h3 dir="ltr" className="text-lg font-semibold rtl:text-right">{d.name}</h3>
              <p className="mt-2">{d.text[lang]}</p>
              <p className="mt-4 text-sm font-semibold">● {statusNames[lang][d.status]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="how" className="bg-navy py-16 text-white">
        <ol className={`${wrap} grid gap-6 md:grid-cols-4`}>
          <li className="md:col-span-4"><h2 className="text-3xl font-semibold">{h.how}</h2></li>
          {h.steps.map(([n, d], i) => (
            <li key={n} className="border-t-2 border-signal pt-4"><b className="text-xl">{i + 1}. {n}</b><p className="mt-2 text-white/75">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} py-16`}>
        <h2 className={h2}>{x.work}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {(["restaurant", "clinic"] as const).map((k) => (
            <Link key={k} href={`/${lang}/demo/${k}`} className="overflow-hidden rounded-xl border border-navy/15 bg-white">
              <div className="flex gap-1.5 bg-navy/10 p-3">{[1, 2, 3].map((n) => <i key={n} className="h-2.5 w-2.5 rounded-full bg-navy/30" />)}</div>
              <div className={`${k === "restaurant" ? "bg-[#7c2d12]" : "bg-[#075985]"} p-10 text-center text-2xl font-semibold text-white`}>{x.demos[k][0]}</div>
              <p className="p-4 text-sm">{x.sample}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-16`}>
        <h2 className={h2}>{h.faqTitle}</h2>
        {h.faq.map(([q, a]) => (
          <details key={q} className="border-t border-navy/20 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>
        ))}
      </section>

      <section id="contact" className="bg-white py-16">
        <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
          <div>
            <h2 className={h2}>{h.form}</h2>
            <p>{t.contact}</p>
            <a href={`mailto:${email}`} className="mt-4 block break-all text-teal underline">{email}</a>
          </div>
          <QuoteForm phone={whatsapp} l={h} />
        </div>
      </section>

      <footer className={`${wrap} flex flex-wrap gap-5 py-8 text-sm`}>
        <span dir="ltr">© {new Date().getFullYear()} HMOCH GROUP</span>
        <Link href={`/${lang}/work`} className="underline">{x.work}</Link>
        <Link href={`/${lang}/privacy`} className="underline">{x.privacy}</Link>
      </footer>
    </>
  );
}
