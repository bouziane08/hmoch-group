import type { Lang } from "./content";

// ثلاث نقاط لكل قسم
export const details: Record<string, Record<Lang, string[]>> = {
  software: {
    en: ["A website in English, Arabic and French", "Works well on phones", "HTTPS and publishing setup"],
    ar: ["موقع بالعربية والإنجليزية والفرنسية", "يعمل جيدًا على الهاتف", "إعداد HTTPS والنشر"],
    fr: ["Site en arabe, anglais et français", "Adapté au téléphone", "HTTPS et mise en ligne"] },
  security: {
    en: ["System hardening", "Access control and two-factor authentication", "Backup and incident planning"],
    ar: ["تحصين الأنظمة", "إدارة الصلاحيات والمصادقة الثنائية", "خطط النسخ الاحتياطي والحوادث"],
    fr: ["Durcissement des systèmes", "Contrôle d’accès et double authentification", "Sauvegardes et plan d’incident"] },
  infrastructure: {
    en: ["Network basics and design", "Linux servers", "Monitoring"],
    ar: ["أساسيات الشبكات وتصميمها", "خوادم لينكس", "المراقبة"],
    fr: ["Bases et conception réseau", "Serveurs Linux", "Supervision"] },
  ai: {
    en: ["AI assistants", "Task automation", "AI to support security"],
    ar: ["مساعدات ذكية", "أتمتة المهام", "الذكاء الاصطناعي لدعم الأمن"],
    fr: ["Assistants IA", "Automatisation", "IA au service de la sécurité"] },
  academy: {
    en: ["Beginner learning material", "Practice labs", "Research notes"],
    ar: ["محتوى تعليمي للمبتدئين", "مختبرات تدريبية", "ملاحظات بحثية"],
    fr: ["Contenus pour débutants", "Laboratoires pratiques", "Notes de recherche"] },
  cloud: {
    en: ["Web hosting", "Virtual private servers", "Cloud backup"],
    ar: ["استضافة المواقع", "الخوادم الافتراضية VPS", "النسخ الاحتياطي السحابي"],
    fr: ["Hébergement web", "Serveurs privés virtuels", "Sauvegarde cloud"] },
  datacenters: {
    en: ["Storage", "Power and cooling", "Physical security"],
    ar: ["التخزين", "الطاقة والتبريد", "الأمن المادي"],
    fr: ["Stockage", "Énergie et refroidissement", "Sécurité physique"] },
};

export const labels = {
  en: { now: "What we offer", dev: "What we are working on", future: "What we plan", soon: "This service is not available yet.", back: "All divisions" },
  ar: { now: "ما نقدمه", dev: "ما نعمل عليه", future: "ما نخطط له", soon: "هذه الخدمة غير متاحة بعد.", back: "كل الأقسام" },
  fr: { now: "Ce que nous proposons", dev: "Ce que nous préparons", future: "Ce que nous prévoyons", soon: "Ce service n’est pas encore disponible.", back: "Toutes les divisions" },
};
