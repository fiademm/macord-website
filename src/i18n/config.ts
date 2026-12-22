export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
export const navItems = [
  { slug: "", en: "Home", fr: "Accueil" },
  { slug: "about", en: "About", fr: "À propos", children: ["leadership", "recognition"] },
  { slug: "academics", en: "Academics", fr: "Enseignement", children: ["cambridge", "french", "languages-stem"] },
  { slug: "student-life", en: "Student Life", fr: "Vie scolaire", children: ["facilities", "activities"] },
  { slug: "admissions", en: "Admissions", fr: "Admissions", children: ["requirements", "application-process"] },
  { slug: "news-events", en: "News & Events", fr: "Actualités et événements" },
  { slug: "resources", en: "Resources", fr: "Ressources", children: ["policies", "prospectus"] },
  { slug: "contact", en: "Contact", fr: "Contact" },
] as const;
export const childLabels: Record<string, { en: string; fr: string }> = {
 leadership: { en: "Leadership & School Story", fr: "Direction et histoire de l'école" },
 recognition: { en: "Accreditations, Partnerships & Awards", fr: "Accréditations, partenariats et distinctions" },
 cambridge: { en: "Cambridge Curriculum", fr: "Programme Cambridge" },
 french: { en: "French National Curriculum", fr: "Programme national français" },
 "languages-stem": { en: "Languages, STEM & Enrichment", fr: "Langues, sciences et enrichissement" },
 facilities: { en: "Facilities & Campus Gallery", fr: "Installations et galerie du campus" },
 activities: { en: "Clubs, Sports & Activities", fr: "Clubs, sports et activités" },
 requirements: { en: "Entry Requirements", fr: "Conditions d'admission" },
 "application-process": { en: "Application Process", fr: "Procédure de candidature" },
 policies: { en: "School Policies", fr: "Politiques de l'école" },
 prospectus: { en: "Prospectus & Downloads", fr: "Brochure et téléchargements" },
};
