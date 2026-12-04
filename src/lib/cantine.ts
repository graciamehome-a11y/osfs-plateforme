import "server-only";
import { getSection } from "./content/store";
import { list, s } from "./content/read";
import { datesCantineReservees } from "./submissions";
import type { CalConfig } from "./calendrier";

export async function calendrierCantine(): Promise<CalConfig> {
  const c = await getSection("cantine");
  const manuelles = list(c, "bloquees").map((x) => s(x, "date")).filter(Boolean);
  return {
    rentree: s(c, "rentree"),
    fin: s(c, "fin"),
    vacances: list(c, "vacances").map((v) => ({ debut: s(v, "debut"), fin: s(v, "fin") })),
    feries: list(c, "feries").map((x) => s(x, "date")).filter(Boolean),
    reservees: [...new Set([...manuelles, ...(await datesCantineReservees())])],
  };
}
