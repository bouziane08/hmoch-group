import type { Lang } from "./content";

export type Status = "now" | "dev" | "future";

export const statusNames: Record<Lang, Record<Status, string>> = {
  en: { now: "Available now", dev: "In development", future: "Future" },
  ar: { now: "متاح الآن", dev: "قيد التطوير", future: "مستقبلي" },
  fr: { now: "Disponible", dev: "En développement", future: "À venir" },
};

export const hero: Record<Lang, { line: string; intro: string }> = {
  en: { line: "Building secure technology for the future. From Algeria.", intro: "A technology group starting small and growing step by step." },
  ar: { line: "نبني تقنية آمنة للمستقبل. من الجزائر.", intro: "مجموعة تقنية تبدأ صغيرة وتتوسع خطوة بخطوة." },
  fr: { line: "Construire une technologie sûre pour l’avenir. Depuis l’Algérie.", intro: "Un groupe technologique qui commence petit et grandit étape par étape." },
};

type Division = { id: string; name: string; status: Status; text: Record<Lang, string> };

export const divisions: Division[] = [
  { id: "software", name: "HMOCH Software", status: "now", text: {
    en: "Websites in three languages with basic security. Apps and SaaS products will follow.",
    ar: "مواقع بثلاث لغات مع حماية أساسية. التطبيقات ومنتجات SaaS لاحقًا.",
    fr: "Sites en trois langues avec une sécurité de base. Applications et SaaS ensuite." } },
  { id: "security", name: "HMOCH Cybersecurity", status: "dev", text: {
    en: "We are building skills in cyber defence and system protection.",
    ar: "نبني مهاراتنا في الدفاع السيبراني وحماية الأنظمة.",
    fr: "Nous développons nos compétences en cyberdéfense et protection des systèmes." } },
  { id: "infrastructure", name: "HMOCH Infrastructure", status: "dev", text: {
    en: "Learning and testing networks, servers and systems.",
    ar: "نتعلم ونختبر الشبكات والخوادم والأنظمة.",
    fr: "Apprentissage et tests des réseaux, serveurs et systèmes." } },
  { id: "ai", name: "HMOCH AI", status: "dev", text: {
    en: "Exploring AI for security and for practical products.",
    ar: "نستكشف الذكاء الاصطناعي للأمن وللمنتجات العملية.",
    fr: "Exploration de l’IA pour la sécurité et des produits concrets." } },
  { id: "academy", name: "HMOCH Academy & R&D", status: "dev", text: {
    en: "Training, research and development.",
    ar: "التدريب والبحث والتطوير.",
    fr: "Formation, recherche et développement." } },
  { id: "cloud", name: "HMOCH Cloud", status: "future", text: {
    en: "Hosting, VPS and cloud services.",
    ar: "الاستضافة وVPS والخدمات السحابية.",
    fr: "Hébergement, VPS et services cloud." } },
  { id: "datacenters", name: "HMOCH Data Centers", status: "future", text: {
    en: "Data centres, storage, power and cooling.",
    ar: "مراكز البيانات والتخزين والطاقة والتبريد.",
    fr: "Centres de données, stockage, énergie et refroidissement." } },
];
