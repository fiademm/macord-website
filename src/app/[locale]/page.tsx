import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";

const pages = [
  ["about", "About Macord", "À propos de Macord"],
  ["about/leadership", "Leadership & School Story", "Direction et histoire de l’école"],
  ["about/recognition", "Accreditations, Partnerships & Awards", "Accréditations, partenariats et distinctions"],
  ["academics", "Academics", "Enseignement"],
  ["academics/cambridge", "Cambridge Curriculum", "Programme Cambridge"],
  ["academics/french", "French National Curriculum", "Programme national français"],
  ["academics/languages-stem", "Languages, STEM & Enrichment", "Langues, sciences et enrichissement"],
  ["student-life", "Student Life", "Vie scolaire"],
  ["student-life/facilities", "Facilities & Campus Gallery", "Installations et galerie du campus"],
  ["student-life/activities", "Clubs, Sports & Activities", "Clubs, sports et activités"],
  ["admissions", "Admissions", "Admissions"],
  ["admissions/requirements", "Entry Requirements", "Conditions d’admission"],
  ["admissions/application-process", "Application Process", "Procédure de candidature"],
  ["news-events", "News & Events", "Actualités et événements"],
  ["resources", "Resources", "Ressources"],
  ["resources/policies", "School Policies", "Politiques de l’école"],
  ["resources/prospectus", "Prospectus & Downloads", "Brochure et téléchargements"],
  ["contact", "Contact", "Contact"],
] as const;
const index = new Map<string, readonly [string,string,string]>(pages.map(p => [p[0],p]));
export function generateStaticParams() { return pages.flatMap(p => [{locale:"en",slug:p[0].split("/")},{locale:"fr",slug:p[0].split("/")}]); }
export default async function Page({params}:{params:Promise<{locale:string;slug:string[]}>}) {
 const {locale,slug}=await params;
 if(!isLocale(locale)) notFound();
 const route=slug.join("/"); const page=index.get(route); if(!page) notFound();
 const fr=locale==="fr";
 return <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
  <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#967026]">{fr?"Maquette indépendante · Contenu de démonstration":"Independent concept · Demonstration content"}</p>
  <h1 className="max-w-3xl font-serif text-4xl leading-tight text-[#193456] md:text-6xl">{fr?page[2]:page[1]}</h1>
  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#213b55]">{fr?"Cette page est une structure de démonstration. Les informations officielles seront ajoutées après validation par l’école.":"This page is a demonstration scaffold. Official school information will be added after school verification."}</p>
  <Link className="mt-10 inline-block border-b-2 border-[#e9b842] py-2 font-semibold text-[#193456]" href={`/${locale}`}>{fr?"Retour à l’accueil":"Back to home"}</Link>
 </section>;
}
