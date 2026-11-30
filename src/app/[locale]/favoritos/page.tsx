import { FavList } from "@/components/FavList";
import { dict, type Locale } from "@/lib/i18n";

export const metadata = { title: "Favoritos", robots: { index: false } };

export default async function Favs({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict(locale).favs;
  return (
    <main className="res gut">
      <div className="wrap mid">
        <h1 className="ptitle">{t.title}</h1>
        <FavList locale={locale} t={t} />
      </div>
    </main>
  );
}
