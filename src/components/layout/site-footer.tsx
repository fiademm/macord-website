import Link from "next/link";
import type { Locale } from "@/i18n/config";

export function SiteFooter({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return <footer className="mt-16 border-t border-[#e5e3dd] bg-[#193456] text-white">
    <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-3">
      <div><p className="font-serif text-2xl font-bold">MACORD</p><p className="text-xs tracking-[.18em]">INTERNATIONAL SCHOOL</p><p className="mt-5 text-sm text-white/80">{fr?"Maquette indépendante. Informations à confirmer par l’école.":"Independent concept. School information pending verification."}</p></div>
      <nav aria-label={fr?"Liens de pied de page":"Footer links"} className="flex flex-col gap-3 text-sm">
        <Link href={`/${locale}/about`}>{fr?"À propos":"About"}</Link>
        <Link href={`/${locale}/academics`}>{fr?"Enseignement":"Academics"}</Link>
        <Link href={`/${locale}/admissions`}>Admissions</Link>
        <Link href={`/${locale}/contact`}>Contact</Link>
      </nav>
      <div className="text-sm text-white/80"><p className="font-semibold text-white">{fr?"Avis":"Notice"}</p><p className="mt-3">{fr?"Images et textes de démonstration. Aucune candidature n’est envoyée depuis ce prototype.":"Demonstration imagery and copy. No admissions applications are sent from this prototype."}</p></div>
    </div>
    <div className="border-t border-white/20 px-6 py-5 text-center text-xs text-white/70">© {new Date().getFullYear()} Macord International School · {fr?"Prototype non officiel":"Unofficial prototype"}</div>
  </footer>;
}
