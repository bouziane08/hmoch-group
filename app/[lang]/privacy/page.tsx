import Link from "next/link";
import { email, type Lang } from "@/lib/content";
import { extra } from "@/lib/extra";

export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const t = extra[lang];
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <Link href={`/${lang}`} className="text-teal underline">HMOCH GROUP</Link>
      <h1 className="my-6 text-3xl font-semibold">{t.privacy}</h1>
      {t.policy.map((p) => <p key={p} className="mb-4">{p}</p>)}
      <a href={`mailto:${email}`} className="break-all text-teal underline">{email}</a>
    </main>
  );
}
