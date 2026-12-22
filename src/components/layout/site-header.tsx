"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconMenu2 } from "@tabler/icons-react";
import { navItems, childLabels, type Locale } from "@/i18n/config";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const alternate = locale === "en" ? "fr" : "en";
  const languageHref = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${alternate}`) || `/${alternate}`;
  const href = (slug: string) => `/${locale}${slug ? `/${slug}` : ""}`;
  const label = locale === "fr" ? "Navigation principale" : "Main navigation";
  return <header className="sticky top-0 z-40 border-b border-[#e5e3dd] bg-white text-[#193456]">
    <div className="mx-auto flex min-h-20 max-w-[1280px] items-center justify-between gap-4 px-4 lg:px-6">
      <Link href={href("")} className="shrink-0 font-serif text-xl font-bold leading-tight" aria-label="Macord International School">
        MACORD<span className="block font-sans text-[9px] tracking-[.19em]">INTERNATIONAL SCHOOL</span>
      </Link>
      <nav aria-label={label} className="hidden min-[1181px]:block">
        <NavigationMenu>
          <NavigationMenuList className="gap-1">
            {navItems.map(item => <NavigationMenuItem key={item.slug}>
              {"children" in item ? <>
                <NavigationMenuTrigger>{item[locale]}</NavigationMenuTrigger>
                <NavigationMenuContent className="min-w-64 p-2">
                  <NavigationMenuLink render={<Link href={href(item.slug)} />}>{item[locale]}</NavigationMenuLink>
                  {item.children.map(child => <NavigationMenuLink key={child} render={<Link href={`${href(item.slug)}/${child}`} />}>{childLabels[child][locale]}</NavigationMenuLink>)}
                </NavigationMenuContent>
              </> : <NavigationMenuLink render={<Link href={href(item.slug)} />} className="px-3 py-2 text-sm font-medium">{item[locale]}</NavigationMenuLink>}
            </NavigationMenuItem>)}
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" render={<Link href={languageHref} hrefLang={alternate} />} aria-label={locale === "en" ? "Switch to French" : "Passer en anglais"}>{alternate.toUpperCase()}</Button>
        <div className="min-[1181px]:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon" aria-label={locale === "fr" ? "Ouvrir le menu" : "Open menu"} />}><IconMenu2 aria-hidden="true" /></SheetTrigger>
            <SheetContent side="right" className="w-[min(90vw,380px)] overflow-y-auto">
              <SheetHeader><SheetTitle>{label}</SheetTitle></SheetHeader>
              <nav aria-label={label} className="px-4 pb-8">
                <Accordion className="w-full">
                  {navItems.map(item => "children" in item ? <AccordionItem key={item.slug} value={item.slug}>
                    <AccordionTrigger>{item[locale]}</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-3 pl-3">
                      <Link href={href(item.slug)} onClick={() => setMobileOpen(false)}>{item[locale]}</Link>
                      {item.children.map(child => <Link key={child} href={`${href(item.slug)}/${child}`} onClick={() => setMobileOpen(false)}>{childLabels[child][locale]}</Link>)}
                    </AccordionContent>
                  </AccordionItem> : <div key={item.slug} className="border-b py-3"><Link href={href(item.slug)} onClick={() => setMobileOpen(false)}>{item[locale]}</Link></div>)}
                </Accordion>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  </header>;
}