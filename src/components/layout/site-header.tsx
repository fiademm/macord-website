"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { childLabels, navItems, type Locale } from "@/i18n/config";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const other = locale === "en" ? "fr" : "en";
  const switchedPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${other}`);
  return <header className="macord-header">
    <div className="macord-header-inner">
      <Link className="macord-brand" href={`/${locale}`} aria-label="Macord International School home">MACORD <span>INTERNATIONAL SCHOOL</span></Link>
      <button type="button" className="macord-menu-toggle" aria-expanded={open} aria-controls="macord-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="macord-nav" aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"} className={open ? "macord-nav is-open" : "macord-nav"}>
        {navItems.map(item => <div className="macord-nav-group" key={item.slug}>
          <Link onClick={() => setOpen(false)} href={`/${locale}${item.slug ? `/${item.slug}` : ""}`}>{item[locale]}</Link>
          {"children" in item && <details><summary aria-label={`${item[locale]} submenu`}>▾</summary><div className="macord-submenu">{item.children.map(child => <Link onClick={() => setOpen(false)} key={child} href={`/${locale}/${item.slug}/${child}`}>{childLabels[child][locale]}</Link>)}</div></details>}
        </div>)}
        <Link className="macord-language" href={switchedPath || `/${other}`} hrefLang={other}>{other.toUpperCase()}</Link>
      </nav>
    </div>
  </header>;
}
