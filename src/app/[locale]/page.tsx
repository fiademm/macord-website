export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const fr = locale === "fr";

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="mb-6 text-sm font-semibold uppercase tracking-widest">
        {fr
          ? "Démonstration indépendante"
          : "Independent demonstration"}
      </p>

      <h1 className="font-serif text-5xl text-[#193456]">
        {fr
          ? "Deux langues. Un monde de possibilités."
          : "Two languages. A world of possibilities."}
      </h1>

      <p className="mt-6 text-lg">
        {fr
          ? "Bienvenue sur notre prototype bilingue."
          : "Welcome to our bilingual prototype."}
      </p>
    </main>
  );
}
