export const languages = ["en", "ar", "fr"] as const;
export type Lang = (typeof languages)[number];
export const names: Record<Lang, string> = { en: "English", ar: "العربية", fr: "Français" };
export const ids = ["security", "infrastructure", "cloud", "software", "ai"] as const;
export const email = "bouzianmokhtar999@gmail.com"; // TODO: ضع بريدك الحقيقي

export const content = {
  en: {
    nav: { about: "About", services: "Services", rd: "R&D", contact: "Contact" },
    title: "Securing. Engineering. Innovating.",
    intro: "A technology group focused on cybersecurity, infrastructure, cloud, software and artificial intelligence.",
    cta: "Discuss your project",
    about: "We treat security as part of engineering from the first design decision, and build systems that can grow with the organisations that use them.",
    services: [
      ["Cybersecurity", "Security assessments, system hardening, access control and incident preparedness."],
      ["Infrastructure & servers", "Network design, server setup, backups and monitoring."],
      ["Cloud", "Migration planning, cloud architecture and cost control."],
      ["Software", "Web applications and internal tools built to be maintained."],
      ["Artificial intelligence", "Assistants and automation applied to real business tasks."],
    ],
    rd: "We experiment with new approaches in security and AI before offering them as services.",
    contact: "Tell us what you need to build or protect.",
  },
  ar: {
    nav: { about: "من نحن", services: "خدماتنا", rd: "البحث والتطوير", contact: "اتصل بنا" },
    title: "نؤمّن. نهندس. نبتكر.",
    intro: "مجموعة تقنية تركز على الأمن السيبراني، البنية التحتية، الحوسبة السحابية، البرمجيات والذكاء الاصطناعي.",
    cta: "ناقش مشروعك معنا",
    about: "نعتبر الأمن جزءًا من الهندسة منذ أول قرار في التصميم، ونبني أنظمة قابلة للنمو مع المؤسسات التي تستخدمها.",
    services: [
      ["الأمن السيبراني", "تقييم أمني، وتحصين الأنظمة، وإدارة الصلاحيات، والاستعداد للحوادث."],
      ["البنية التحتية والخوادم", "تصميم الشبكات، وإعداد الخوادم، والنسخ الاحتياطي والمراقبة."],
      ["الحوسبة السحابية", "تخطيط الترحيل، وتصميم البنية السحابية، وضبط التكاليف."],
      ["البرمجيات", "تطبيقات ويب وأدوات داخلية سهلة الصيانة."],
      ["الذكاء الاصطناعي", "مساعدات ذكية وأتمتة لمهام العمل الفعلية."],
    ],
    rd: "نختبر أساليب جديدة في الأمن والذكاء الاصطناعي قبل أن نقدمها كخدمات.",
    contact: "أخبرنا بما تريد بناءه أو حمايته.",
  },
  fr: {
    nav: { about: "À propos", services: "Services", rd: "R&D", contact: "Contact" },
    title: "Sécuriser. Concevoir. Innover.",
    intro: "Un groupe technologique axé sur la cybersécurité, infrastructure, cloud, logiciel et intelligence artificielle.",
    cta: "Parlons de votre projet",
    about: "La sécurité fait partie de l’ingénierie dès la première décision de conception. Nous bâtissons des systèmes capables d’évoluer avec leurs utilisateurs.",
    services: [
      ["Cybersécurité", "Audits, durcissement des systèmes, contrôle des accès et préparation aux incidents."],
      ["Infrastructure et serveurs", "Conception réseau, serveurs, sauvegardes et supervision."],
      ["Cloud", "Planification de migration, architecture cloud et maîtrise des coûts."],
      ["Logiciel", "Applications web et outils internes faciles à maintenir."],
      ["Intelligence artificielle", "Assistants et automatisation appliqués à des tâches réelles."],
    ],
    rd: "Nous testons de nouvelles approches en sécurité et en IA avant d’en faire des services.",
    contact: "Dites-nous ce que vous voulez construire ou protéger.",
  },
};
export const whatsapp = "213000000000";
