import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { content, languages, type Lang } from "@/lib/content";
import "../globals.css";
import Frame from "@/components/Frame";

const latin = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-latin" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--font-arabic" });

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = content[(await params).lang as Lang];
  return { title: `HMOCH GROUP | ${t?.title}`, description: t?.intro };
}

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!languages.includes(lang as Lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${latin.variable} ${arabic.variable}`}>
      <body className="font-sans leading-relaxed"><Frame lang={lang as Lang}>{children}</Frame></body>
    </html>
  );
}
