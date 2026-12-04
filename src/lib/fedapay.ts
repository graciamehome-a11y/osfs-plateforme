import "server-only";

// Paiement des dons via FedaPay (Mobile Money MTN, Moov, Celtiis ; cartes Visa et Mastercard).
// Clé secrète et environnement dans les variables d'environnement, jamais dans le code :
//   FEDAPAY_SECRET_KEY=sk_sandbox_...   FEDAPAY_ENV=sandbox | live
// Aucune donnée de carte ou de compte Mobile Money ne transite par le site :
// le donateur paie sur la page sécurisée de FedaPay.

const base = () => (process.env.FEDAPAY_ENV === "live" ? "https://api.fedapay.com/v1" : "https://sandbox-api.fedapay.com/v1");

export const fedapayConfigured = () => Boolean(process.env.FEDAPAY_SECRET_KEY);
export const fedapayMode = () => (process.env.FEDAPAY_ENV === "live" ? "live" : "sandbox");

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${base()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.FEDAPAY_SECRET_KEY}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`FedaPay ${path} : ${res.status}`);
  return (await res.json()) as T;
}

type Transaction = { id: number; status: string };

export async function creerPaiement(p: {
  montant: number;
  description: string;
  callbackUrl: string;
  prenom: string;
  nom: string;
  email: string;
}) {
  const created = await call<{ "v1/transaction": Transaction }>("/transactions", {
    method: "POST",
    body: JSON.stringify({
      description: p.description,
      amount: p.montant,
      currency: { iso: "XOF" },
      callback_url: p.callbackUrl,
      customer: { firstname: p.prenom, lastname: p.nom, email: p.email },
    }),
  });
  const tx = created["v1/transaction"];
  const token = await call<{ token: string; url: string }>(`/transactions/${tx.id}/token`, { method: "POST" });
  return { transactionId: String(tx.id), url: token.url };
}

// Statut vérifié directement auprès de FedaPay (on ne se fie pas aux paramètres du retour).
export async function statutPaiement(id: string) {
  const r = await call<{ "v1/transaction": Transaction }>(`/transactions/${encodeURIComponent(id)}`);
  return r["v1/transaction"].status;
}

export const estPaye = (status: string) => status === "approved" || status === "transferred";
