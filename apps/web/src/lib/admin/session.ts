/** Session admin compatible Edge (Web Crypto). */

export const ADMIN_COOKIE = "echo_admin_session";

function secret(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return process.env.ADMIN_SESSION_SECRET || password;
}

async function hmacHex(message: string, keyMaterial: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(keyMaterial),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message),
  );
  return [...new Uint8Array(sig)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function signAdminSession(): Promise<string> {
  const keyMaterial = secret();
  if (!keyMaterial) {
    throw new Error("Administration verrouillée.");
  }
  const issued = Date.now().toString();
  const sig = await hmacHex(issued, keyMaterial);
  return `${issued}.${sig}`;
}

export async function verifyAdminSession(
  token: string | undefined | null,
): Promise<boolean> {
  const keyMaterial = secret();
  if (!keyMaterial || !token) return false;
  const [issued, sig] = token.split(".");
  if (!issued || !sig) return false;
  const age = Date.now() - Number(issued);
  if (!Number.isFinite(age) || age < 0 || age > 1000 * 60 * 60 * 12) {
    return false;
  }
  const expected = await hmacHex(issued, keyMaterial);
  if (expected.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) {
    diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  }
  return diff === 0;
}
