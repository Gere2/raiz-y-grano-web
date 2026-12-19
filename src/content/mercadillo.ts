import type { PageMeta } from "@/routes";

// Mercado Navideño de Pozuelo. La caseta y los horarios no son los del campus.
// El enlace lleva al paseo central a la altura de Oslo, no a una ficha comercial.
export const MARKET = {
  path: "/mercadillo-navidad-pozuelo",
  photo: "/brand/caseta-pozuelo-2026.jpg",
  alt: "Caseta 9 de Raíz y Grano con el lazo rojo en el Mercado Navideño de Pozuelo",
  start: "2026-12-19T10:00:00+01:00",
  end: "2026-12-28T20:00:00+01:00",
  agenda: "https://www.pozuelodealarcon.org/navidad-en-pozuelo-2026/mercado-navideno",
  map: "https://www.google.com/maps/dir/?api=1&destination=40.43738,-3.79506&travelmode=walking",
  hours: "10:00–15:00 · 17:00–20:00",
  exceptions: "El 24 solo de 10:00 a 15:00. El 25 cerramos.",
  // Carta de la caja del mercadillo a 19 de diciembre.
  drinks: [
    ["Espresso", 2.5], ["Americano", 2.5], ["Cortado", 2.8],
    ["Latte", 3], ["Cappuccino", 3], ["Flat White", 3.5], ["Iced Latte", 4],
    ["Matcha", 3.5], ["Iced Matcha", 4], ["Chai", 3.5], ["Iced Chai", 4], ["Dirty Chai", 5],
  ],
} as const;

export function marketLive(now = Date.now()) {
  return now >= Date.parse(MARKET.start) && now < Date.parse(MARKET.end);
}

export function marketMeta(live = marketLive()): PageMeta {
  if (!live) return {
    path: MARKET.path,
    noindex: true,
    title: {
      es: "Mercadillo de Pozuelo 2026 · Raíz y Grano",
      en: "Pozuelo Christmas Market 2026 · Raíz y Grano",
      fr: "Marché de Noël de Pozuelo 2026 · Raíz y Grano",
    },
    description: {
      es: "La caseta de Raíz y Grano está cerrada. Consulta la ubicación y el horario de nuestra cafetería en la UFV.",
      en: "Our market stall is closed. Find our café on the UFV campus and check its opening hours.",
      fr: "Notre chalet est fermé. Retrouvez notre café sur le campus de l’UFV et consultez ses horaires.",
    },
  };
  return {
    path: MARKET.path,
    title: {
      es: "Café en el mercadillo de Navidad de Pozuelo · Raíz y Grano",
      en: "Specialty coffee at Pozuelo Christmas Market · Raíz y Grano",
      fr: "Café au marché de Noël de Pozuelo · Raíz y Grano",
    },
    description: {
      es: "Café de especialidad, matcha y chai en la caseta 9 del Mercado Navideño de Pozuelo de Alarcón. Avenida de Europa, entre ABANCA y Santander. Del 19 al 28 de diciembre.",
      en: "Find specialty coffee, matcha and chai at stall 9 of Pozuelo Christmas Market on Avenida de Europa, between ABANCA and Santander. 19–28 December 2026.",
      fr: "Café de spécialité, matcha et chai au chalet 9 du marché de Noël de Pozuelo, Avenida de Europa, entre ABANCA et Santander. Du 19 au 28 décembre 2026.",
    },
  };
}
