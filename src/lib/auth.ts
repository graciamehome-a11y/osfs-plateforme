import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

// Accès à l'administration : un mot de passe commun défini dans les variables
// d'environnement (ADMIN_PASSWORD, ADMIN_SECRET). Les rôles par responsable
// (cantine, école, Marathon…) viendront avec la base de données.

const COOKIE = "osfs_admin";
const DUREE = 60 * 60 * 8; // 8 heures

const secret = () => process.env.ADMIN_SECRET ?? "";
export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && secret().length >= 16);

const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(pw: string) {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  return adminConfigured() && safeEqual(sign(pw), sign(expected));
}

export async function openSession() {
  const exp = String(Math.floor(Date.now() / 1000) + DUREE);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DUREE,
  });
}

export async function closeSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const v = (await cookies()).get(COOKIE)?.value ?? "";
  await connection();
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Non autorisé");
}
