import { useEffect, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { useCopy } from "@/i18n";
import { MARKET, marketLive } from "@/content/mercadillo";

// Una pestaña abierta o una copia anterior de Pages también caduca.
// Al hidratar, empezar con la misma versión que llegó en el HTML.
export function useMarketLive() {
  const [live, setLive] = useState(() =>
    typeof document !== "undefined" && document.getElementById("root")?.hasChildNodes()
      ? !!document.querySelector("[data-market-live]")
      : marketLive(),
  );
  useEffect(() => {
    // Una copia ya publicada solo puede caducar. Un reloj atrasado no
    // convierte una página activa en un cierre anterior a su apertura.
    const refresh = () => {
      if (Date.now() >= Date.parse(MARKET.end)) setLive(false);
    };
    refresh();
    const delay = Date.parse(MARKET.end) - Date.now();
    const id = delay > 0 && delay <= 2_147_483_647 ? window.setTimeout(refresh, delay) : undefined;
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return live;
}

export function MarketNotice() {
  const live = useMarketLive();
  const c = useCopy({
    es: ["Café en el mercadillo de Navidad de Pozuelo", "Caseta 9 · Av. de Europa · 19–28 dic", "Mapa, horario y carta"],
    en: ["Coffee at Pozuelo Christmas Market", "Stall 9 · Av. de Europa · 19–28 Dec", "Map, hours and menu"],
    fr: ["Café au marché de Noël de Pozuelo", "Chalet 9 · Av. de Europa · 19–28 déc.", "Plan, horaires et carte"],
  });
  if (!live) return null;
  return (
    <a data-market-live="" href={MARKET.path}
      className="flex items-center justify-center gap-3 bg-forest px-4 py-3 text-paper hover:bg-forest-dark sm:gap-5">
      <MapPin className="hidden h-5 w-5 shrink-0 sm:block" aria-hidden="true" />
      <span className="flex flex-col gap-0.5 sm:gap-1 lg:flex-row lg:items-baseline lg:gap-4">
        <strong className="text-balance">{c[0]}</strong>
        <span className="text-sm">{c[1]}</span>
        <span className="text-sm underline underline-offset-4">{c[2]}</span>
      </span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
