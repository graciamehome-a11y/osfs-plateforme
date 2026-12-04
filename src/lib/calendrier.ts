// Disponibilité de la Grande Cantine. Les dates viennent de l'administration
// (année scolaire, vacances, jours fériés, dates bloquées) et des réservations acceptées.

export type CalConfig = {
  rentree: string;
  fin: string;
  vacances: { debut: string; fin: string }[];
  feries: string[];
  reservees: string[];
};

export type Statut = "cours" | "reserve" | "libre";

const inRange = (d: string, a: string, b: string) => Boolean(a && b) && d >= a && d <= b;

export function statutDuJour(cfg: CalConfig, iso: string): Statut {
  if (cfg.reservees.includes(iso)) return "reserve";
  if (!inRange(iso, cfg.rentree, cfg.fin)) return "libre";
  const dow = new Date(`${iso}T12:00:00Z`).getUTCDay();
  const weekend = dow === 0 || dow === 6;
  const ferie = cfg.feries.includes(iso);
  const vac = cfg.vacances.some((v) => inRange(iso, v.debut, v.fin));
  return weekend || ferie || vac ? "libre" : "cours";
}
