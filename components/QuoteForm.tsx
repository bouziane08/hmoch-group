"use client";

type L = { name: string; business: string; need: string; send: string };

export default function QuoteForm({ phone, l }: { phone: string; l: L }) {
  const field = "w-full rounded-lg border border-navy/25 bg-white p-3 text-navy";
  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const text = [`${l.name}: ${f.get("name")}`, `${l.business}: ${f.get("business")}`, `${l.need} ${f.get("need")}`].join("\n");
        window.location.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
      }}
    >
      <label>{l.name}<input name="name" required className={field} /></label>
      <label>{l.business}<input name="business" required className={field} /></label>
      <label>{l.need}<textarea name="need" required rows={4} className={field} /></label>
      <button className="rounded-lg bg-teal p-3 font-semibold text-white">{l.send}</button>
    </form>
  );
}
