"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { content, languages, names, type Lang } from "@/lib/content";
import { extra } from "@/lib/extra";
import { home } from "@/lib/home";

export default function Frame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const path = usePathname();
  if (path.includes("/demo/")) return <>{children}</>;
  const t = content[lang], x = extra[lang];
  const nav = [["about", t.nav.about], ["services", t.nav.services], ["how", home[lang].how], ["contact", t.nav.contact]];
  const links = nav.map(([id, label]) => <Link key={id} href={`/${lang}#${id}`} className="hover:text-signal">{label}</Link>);
  const brand = <Link href={`/${lang}`} dir="ltr" className="flex items-center gap-2 font-semibold"><img src="/logo.svg" alt="" className="h-8 w-8" />HMOCH GROUP</Link>;

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-navy text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
          {brand}
          <nav className="hidden gap-6 md:flex">{links}</nav>
          <details className="relative">
            <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
            <div className="absolute end-0 top-10 flex w-52 flex-col gap-3 rounded-lg border border-white/15 bg-navy p-4"
              onClick={(e) => { (e.currentTarget.parentElement as HTMLDetailsElement).open = false; }}>
              {links}
              <hr className="border-white/15" />
              {languages.map((l) => <Link key={l} href={path.replace(`/${lang}`, `/${l}`)} lang={l} className={l === lang ? "text-signal" : ""}>{names[l]}</Link>)}
            </div>
          </details>
        </div>
      </header>
      {children}
      <footer className="bg-navy text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-6 px-5 py-10 text-sm">
          {brand}
          <Link href={`/${lang}/work`}>{x.work}</Link>
          <Link href={`/${lang}/privacy`}>{x.privacy}</Link>
          <span dir="ltr">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  );
}
