import { MARKET } from "@/content/mercadillo";
import { SITE, formatShift } from "@/content/site";
import { PAGES, type PageMeta } from "@/routes";

/**
 * Etiquetas del <head> de cada página prerenderizada: título, descripción,
 * URL canónica, vista previa para redes y mensajería (Open Graph) y, en la
 * portada, los datos estructurados del local para los buscadores.
 */

const OG_IMAGE = `${SITE.url}/og.jpg`;

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Datos estructurados del local (schema.org CafeOrCoffeeShop). */
export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/icon-512.png`,
    image: OG_IMAGE,
    description:
      "Café de especialidad, matcha y repostería en el campus de la Universidad Francisco de Vitoria. Pedidos por app para recoger en barra.",
    servesCuisine: ["Café de especialidad", "Matcha", "Repostería"],
    priceRange: "€",
    currenciesAccepted: "EUR",
    acceptsReservations: false,
    hasMap: SITE.mapsPlace,
    geo: { "@type": "GeoCoordinates", latitude: 40.441888, longitude: -3.8347866 },
    hasMenu: `${SITE.url}/carta`,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.street} (campus de la ${SITE.address.campus}, entre el Edificio H y el CRAI)`,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    containedInPlace: {
      "@type": "CollegeOrUniversity",
      name: SITE.address.campus,
      hasMap: SITE.campusMap,
      url: "https://www.ufv.es",
    },
    openingHoursSpecification: SITE.hours.shifts.map((shift) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SITE.hours.days.map((d) => DAYS[d - 1]),
      opens: shift.opens,
      closes: shift.closes,
    })),
    sameAs: [SITE.instagram.url, SITE.app.home],
  };
}

// El evento es el mercado municipal. Raíz y Grano participa con una caseta.
// No dar de alta otra cafetería ni sustituir el domicilio del campus.
export function marketEvent() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Mercado Navideño de Pozuelo de Alarcón 2026",
    startDate: MARKET.start,
    endDate: MARKET.end,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: canonicalUrl(MARKET.path),
    sameAs: MARKET.agenda,
    image: [SITE.url + MARKET.photo],
    description: `Raíz y Grano participa con café de especialidad, matcha y chai en la caseta 9, entre ABANCA y Santander. Horario de la caseta de 10:00 a 15:00 y de 17:00 a 20:00. ${MARKET.exceptions}`,
    organizer: { "@type": "Organization", name: "Brandy Be", url: "https://brandybe.com/" },
    attendee: { "@type": "Organization", name: SITE.name, url: SITE.url },
    location: {
      "@type": "Place",
      name: "Bulevar de la Avenida de Europa",
      hasMap: MARKET.map,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida de Europa",
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: "28224",
        addressCountry: SITE.address.country,
      },
    },
  };
}

export function headTags(meta: PageMeta): string {
  const market = meta.path === MARKET.path && !meta.noindex;
  const url = canonicalUrl(meta.path);
  const title = esc(meta.title.es);
  const description = esc(meta.description.es);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${market ? SITE.url + MARKET.photo : OG_IMAGE}" />`,
    `<meta property="og:image:width" content="${market ? 900 : 1200}" />`,
    `<meta property="og:image:height" content="${market ? 1200 : 630}" />`,
    `<meta property="og:image:alt" content="${market ? MARKET.alt : "Raíz y Grano, café de especialidad en el campus de la UFV"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (market) {
    // El primer rastreo de Google interpretó la caducidad como una exclusión.
    // La versión posterior al evento ya genera noindex desde marketMeta.
    tags.push('<meta name="robots" content="index, follow, max-image-preview:large" />');
    tags.push(`<script type="application/ld+json">${JSON.stringify(marketEvent()).replace(/</g, "\\u003c")}</script>`);
  }
  if (meta.path === "/") {
    tags.push(`<script type="application/ld+json">${JSON.stringify(localBusiness()).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}

/** Página mínima que redirige una URL antigua a la nueva. */
export function redirectPage(to: string): string {
  const target = /^https?:/.test(to) ? to : `${SITE.url}${to}`;
  const safe = esc(target);
  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>Raíz y Grano</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${safe}" />
    <meta http-equiv="refresh" content="0; url=${safe}" />
    <script>(function (t) { var i = t.indexOf("#"); location.replace(i < 0 ? t + location.search : t.slice(0, i) + location.search + t.slice(i)); })(${JSON.stringify(to)});</script>
  </head>
  <body>
    <p><a href="${safe}">Raíz y Grano</a></p>
  </body>
</html>
`;
}

/**
 * /llms.txt: resumen en texto plano para asistentes de IA (horario, sitio,
 * dónde pedir). Sale de los mismos datos que la web, para que no se desfase.
 */
export function llmsTxt(pagesToList = PAGES): string {
  const market = pagesToList.some((p) => p.path === MARKET.path && !p.noindex)
    ? `## [Caseta 9 del mercadillo de Navidad de Pozuelo](${canonicalUrl(MARKET.path)})

Solo del 19 al 28 de diciembre de 2026, hasta las 20:00 del día 28 (hora de Madrid). Raíz y Grano está en el bulevar de la Avenida de Europa, Pozuelo de Alarcón, Madrid, entre ABANCA y Santander, junto a la calle Oslo. [Cómo llegar a pie](${MARKET.map}).
Horario de la caseta de 10:00 a 15:00 y de 17:00 a 20:00, incluidos los fines de semana. ${MARKET.exceptions}
Café de especialidad desde 2,50 €, matcha y chai desde 3,50 €, bolsas de café colombiano desde 15 €. Se pide en la caseta. Los pedidos de la app se recogen en el campus.

## Campus UFV

` : "";
  const shifts = SITE.hours.shifts.map((s) => `de ${formatShift(s).replace(" – ", " a ")}`).join(" y ");
  const pages = pagesToList.filter((page) => !page.noindex && page.path !== "/" && page.path !== MARKET.path)
    .map((page) => `- [${page.title.es.split(" · ")[0]}](${canonicalUrl(page.path)}): ${page.description.es}`)
    .join("\n");
  return `# ${SITE.name}

${market}> Café de especialidad para llevar en el parking del campus de la ${SITE.address.campus} (${SITE.address.locality}, ${SITE.address.region}), entre el Edificio H y el CRAI. Abre de lunes a viernes, ${shifts}; sábado y domingo, cerrado. Se puede pedir en la barra del food truck o por adelantado en la app ${SITE.app.home} para recoger en barra.

## Páginas

${pages}

## Contacto

- Correo: ${SITE.email}
- Instagram: ${SITE.instagram.url}
- App de pedidos: ${SITE.app.home}
`;
}

export function sitemap(lastmod: string, pagesToList = PAGES): string {
  const urls = pagesToList.filter((page) => !page.noindex)
    .map(
      (page) =>
        `  <url><loc>${canonicalUrl(page.path)}</loc><lastmod>${lastmod}</lastmod><priority>${page.path === "/" ? "1.0" : "0.7"}</priority></url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
