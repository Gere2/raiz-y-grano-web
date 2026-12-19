import { describe, expect, it, vi } from "vitest";
import { render } from "./entry-server";
import { MARKET, marketLive, marketMeta } from "./content/mercadillo";
import { headTags, llmsTxt, localBusiness, marketEvent, sitemap } from "./seo";

describe("caseta temporal de Pozuelo", () => {
  it("comienza y acaba en hora de Madrid, incluidos el 24 por la tarde y el 25 como información", () => {
    expect(marketLive(Date.parse("2026-12-19T08:59:59Z"))).toBe(false);
    expect(marketLive(Date.parse("2026-12-19T09:00:00Z"))).toBe(true);
    expect(marketLive(Date.parse("2026-12-25T10:00:00Z"))).toBe(true);
    expect(marketLive(Date.parse("2026-12-28T18:59:59Z"))).toBe(true);
    expect(marketLive(Date.parse("2026-12-28T19:00:00Z"))).toBe(false);
  });

  it.each([true, false])("prerenderiza, enlaza y retira juntos HTML, sitemap, evento y resumen. Activa %s", (live) => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date(live ? MARKET.start : MARKET.end));
      const meta = marketMeta();
      const page = render(MARKET.path);
      const head = headTags(meta);
      const summary = llmsTxt([meta]);
      for (const html of [render("/"), render("/carta"), summary, sitemap("2026-12-19", [meta])]) {
        expect(html.includes(MARKET.path)).toBe(live);
      }
      expect(head.includes("noindex")).toBe(!live);
      expect(head).not.toContain("unavailable_after");
      expect(head.includes('name="robots" content="index, follow')).toBe(live);
      expect(head.includes(JSON.stringify(marketEvent()))).toBe(live);
      for (const content of [summary, page, head]) {
        for (const fact of ["ABANCA", "Santander", "25 cerramos", "caseta 9"]) {
          expect(content.toLowerCase().includes(fact.toLowerCase())).toBe(live);
        }
      }
      expect(page.includes("2,80 €")).toBe(live);
      expect(page.includes("15 €")).toBe(live);
      expect(page.includes("travelmode=walking")).toBe(live);
      expect(page).not.toContain("app.raizygrano.com");
      expect(page).not.toContain("Sábado y domingo, cerrado");
      expect(page).not.toContain('href="/caseta/');
      if (live) {
        expect(head).toContain(`rel="canonical" href="https://raizygrano.com${MARKET.path}"`);
        expect(page).toContain("10:00–15:00 · 17:00–20:00");
        expect(page).toContain(MARKET.agenda);
        expect(summary).toContain("diciembre de 2026");
      } else {
        expect(page).toContain("está cerrada");
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it("mantiene la dirección y el mapa de la UFV separados del mercado", () => {
    expect(marketEvent().organizer.name).toBe("Brandy Be");
    expect(marketEvent().location.hasMap).not.toEqual(localBusiness().hasMap);
    expect(localBusiness().address.streetAddress).toContain("campus");
    expect(headTags(marketMeta(true))).not.toContain("CafeOrCoffeeShop");
    expect(MARKET.drinks).toHaveLength(12);
  });
});
