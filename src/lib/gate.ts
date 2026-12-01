/** Private preview: when SITE_PASSWORD is set, every page asks for it first. */
export const GATE_COOKIE = "lupa_acesso";

export async function gateToken(password: string) {
  const data = new TextEncoder().encode(`lupa-gate:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}
