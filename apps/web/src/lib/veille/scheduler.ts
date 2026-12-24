/**
 * Planificateur réel : 8 h, heure de Paris.
 * La une n’est actualisée qu’après validation humaine.
 */

import { runScheduledVeille } from "./store";

const g = globalThis as unknown as { __echoVeilleScheduler?: boolean };

function parisParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    weekday: get("weekday"),
  };
}

export function startVeilleScheduler(): void {
  if (g.__echoVeilleScheduler) return;
  g.__echoVeilleScheduler = true;

  const tick = () => {
    const now = parisParts();
    if (now.hour > 8 || (now.hour === 8 && now.minute >= 0)) {
      void runScheduledVeille({ weekly: now.weekday === "Mon" });
    }
  };

  tick();
  setInterval(tick, 60_000);
}
