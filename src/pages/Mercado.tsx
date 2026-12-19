import { useEffect } from "react";
import { MapPin } from "lucide-react";
import { LanguageSwitch } from "@/components/Header";
import { useMarketLive } from "@/components/MarketNotice";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { MARKET, marketMeta } from "@/content/mercadillo";
import { SITE } from "@/content/site";
import { formatPrice, useCopy, useLang } from "@/i18n";

const COPY = {
  es: {
    date: "19–28 de diciembre de 2026",
    title: "Café de especialidad en el mercadillo de Navidad de Pozuelo",
    stall: "Caseta 9",
    address: "Bulevar de la Avenida de Europa, Pozuelo de Alarcón. Estamos entre ABANCA y Santander, a la altura de la calle Oslo.",
    hours: "Horario de la caseta",
    exceptions: MARKET.exceptions,
    map: "Cómo llegar a pie", menu: "Ver la carta", photo: MARKET.alt,
    find: "Busca el lazo rojo sobre el mostrador de madera.",
    drinks: "Carta de la caseta", order: "Pide en el mostrador. Los pedidos de la app se recogen en la UFV.",
    milk: "Con avena, almendra o coco, el cortado cuesta 3 €. En las demás bebidas con leche, la opción vegetal suma 0,50 €.",
    gift: "Café para regalar", bags: "Tenemos bolsas de café colombiano en grano de Amor Perfecto desde 15 €. Cuéntanos qué cafetera usas y te ayudamos a elegir una bolsa.",
    agenda: "Programa del Mercado Navideño de Pozuelo", campus: "Ver la cafetería de la UFV",
    closed: "La caseta de Pozuelo está cerrada", legal: "Aviso legal",
  },
  en: {
    date: "19–28 December 2026",
    title: "Specialty coffee at Pozuelo Christmas Market",
    stall: "Stall 9",
    address: "On the central promenade of Avenida de Europa, Pozuelo de Alarcón. Find us between ABANCA and Santander, by Calle Oslo.",
    hours: "Stall hours", exceptions: "24 December from 10:00 to 15:00 only. Closed on 25 December.",
    map: "Walking directions", menu: "See the menu", photo: "Raíz y Grano stall 9 with a red bow at Pozuelo Christmas Market",
    find: "Look for the red bow above the wooden counter.",
    drinks: "Market menu", order: "Order at the counter. App orders are for collection at UFV.",
    milk: "A cortado with oat, almond or coconut milk costs €3. For other milk drinks, add €0.50 for plant milk.",
    gift: "Coffee gifts", bags: "Take home Colombian whole-bean coffee from Amor Perfecto for €15 and up. Tell us how you brew your coffee and we’ll help you choose a bag.",
    agenda: "Pozuelo Christmas Market programme", campus: "Visit our UFV café",
    closed: "Our market stall is closed", legal: "Legal notice",
  },
  fr: {
    date: "Du 19 au 28 décembre 2026",
    title: "Café de spécialité au marché de Noël de Pozuelo",
    stall: "Chalet 9",
    address: "Sur la promenade centrale de l’Avenida de Europa, à Pozuelo de Alarcón. Entre ABANCA et Santander, à hauteur de la Calle Oslo.",
    hours: "Horaires du chalet", exceptions: "Le 24 décembre de 10 h à 15 h uniquement. Fermé le 25 décembre.",
    map: "Itinéraire à pied", menu: "Voir la carte", photo: "Chalet 9 de Raíz y Grano avec son nœud rouge au marché de Noël de Pozuelo",
    find: "Repérez le nœud rouge au-dessus du comptoir en bois.",
    drinks: "Carte du chalet", order: "Commandez au comptoir. Les commandes de l’appli se retirent à l’UFV.",
    milk: "Le cortado au lait d’avoine, d’amande ou de coco coûte 3 €. Pour les autres boissons au lait, le supplément végétal est de 0,50 €.",
    gift: "Du café à offrir", bags: "Emportez du café colombien en grains d’Amor Perfecto dès 15 €. Dites-nous quelle cafetière vous utilisez et nous vous aiderons à choisir un paquet.",
    agenda: "Programme du marché de Noël de Pozuelo", campus: "Voir notre café à l’UFV",
    closed: "Notre chalet est fermé", legal: "Mentions légales",
  },
};

export default function Mercado() {
  const live = useMarketLive();
  const c = useCopy(COPY);
  const { lang } = useLang();

  // En una copia en caché, retirar también el evento y sus metadatos al cierre.
  useEffect(() => {
    if (live || Date.now() < Date.parse(MARKET.end)) return;
    const meta = marketMeta(false);
    document.title = meta.title[lang];
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description[lang]);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex");
    document.querySelector('script[type="application/ld+json"]')?.remove();
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title[lang]);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description[lang]);
  }, [live, lang]);

  return (
    <Container className="pb-8">
      <div className="flex items-center justify-between gap-2 border-b border-forest/20 py-4">
        <a href="/" className="display flex items-center gap-2 text-lg text-forest sm:text-2xl">
          <img src="/brand/marca.png" alt="" width={40} height={40} className="hidden sm:block" />
          {SITE.name}
        </a>
        <LanguageSwitch />
      </div>
      {live ? (
        <article data-market-live="">
          <div className="grid items-center gap-7 py-7 sm:py-12 md:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{c.date}</Eyebrow>
              <h1 className="display mt-3 text-[2.25rem] leading-[1.06] text-forest sm:text-5xl lg:text-[3.55rem]">{c.title}</h1>
              <h2 className="display mt-6 flex items-center gap-2 text-2xl text-clay-dark">
                <MapPin className="h-5 w-5" aria-hidden="true" />{c.stall}
              </h2>
              <p className="mt-2 max-w-lg text-[17px] leading-relaxed">{c.address}</p>
              <h2 className="eyebrow mt-6">{c.hours}</h2>
              <p className="mt-1 text-xl font-semibold tabular-nums text-forest">{MARKET.hours}</p>
              <p className="mt-1 text-ink-soft">{c.exceptions}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink to={MARKET.map}>{c.map}</ButtonLink>
                <a className="link" href="#carta-caseta">{c.menu}</a>
              </div>
            </div>
            <figure>
              <img src={MARKET.photo} width="900" height="1200" alt={c.photo}
                className="aspect-square w-full rounded-2xl object-cover lg:aspect-[4/5]" />
              <figcaption className="mt-3 text-center text-sm text-ink-soft">{c.find}</figcaption>
            </figure>
          </div>
          <section id="carta-caseta" className="border-t border-forest/20 py-8 sm:py-12">
            <h2 className="display text-4xl text-forest">{c.drinks}</h2>
            <p className="mt-3 text-ink-soft">{c.order}</p>
            <dl className="mt-5 grid gap-x-16 md:grid-flow-col md:grid-rows-6">
              {MARKET.drinks.map(([name, price]) => (
                <div key={name} className="flex items-baseline justify-between gap-3 border-b border-forest/15 py-3 text-lg">
                  <dt>{name}</dt>
                  <dd className="font-semibold tabular-nums text-forest">{formatPrice(price, lang)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-ink-soft">{c.milk}</p>
            <h2 className="display mt-9 text-3xl text-forest">{c.gift}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed [text-wrap:balance]">{c.bags}</p>
            <p className="mt-6"><a className="link" href={MARKET.agenda}>{c.agenda}</a> · Brandy Be</p>
          </section>
        </article>
      ) : (
        <h1 className="display py-16 text-4xl text-forest">{c.closed}</h1>
      )}
      <footer className="flex flex-wrap justify-between gap-4 border-t border-forest/20 pt-6 text-sm">
        <a className="link" href="/#visitanos">{c.campus}</a>
        <a className="link" href="/aviso-legal">{SITE.legal.name} · {c.legal}</a>
      </footer>
    </Container>
  );
}
