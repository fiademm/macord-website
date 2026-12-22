import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { SiteHeader } from "@/components/layout/site-header";
export async function generateStaticParams() { return [{ locale: "en" }, { locale: "fr" }]; }
export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <><SiteHeader locale={locale} /><main id="main-content">{children}</main></>;
}
