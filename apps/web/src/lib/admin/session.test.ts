import { safeAdminNext } from "./next-path";
import { signAdminSession, verifyAdminSession } from "./session";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

async function main() {
  const previousPassword = process.env.ADMIN_PASSWORD;
  const previousSecret = process.env.ADMIN_SESSION_SECRET;

  delete process.env.ADMIN_PASSWORD;
  delete process.env.ADMIN_SESSION_SECRET;

  let forged = false;
  try {
    await signAdminSession();
  } catch {
    forged = true;
  }
  assert(forged, "sans mot de passe, aucune session n’est émise");
  assert(
    !(await verifyAdminSession(`${Date.now()}.deadbeef`)),
    "sans mot de passe, une session est refusée",
  );

  process.env.ADMIN_PASSWORD = "mot-de-passe-test";
  const token = await signAdminSession();
  assert(await verifyAdminSession(token), "session signée acceptée");
  assert(!(await verifyAdminSession(`${token}x`)), "signature altérée refusée");

  delete process.env.ADMIN_PASSWORD;
  assert(
    !(await verifyAdminSession(token)),
    "une session déjà émise est refusée si le mot de passe disparaît",
  );

  assert(safeAdminNext("/admin/articles") === "/admin/articles", "chemin admin conservé");
  assert(safeAdminNext("https://example.com") === "/admin", "URL externe refusée");
  assert(safeAdminNext("//example.com") === "/admin", "URL protocole-relative refusée");
  assert(safeAdminNext("/actualites") === "/admin", "chemin hors admin refusé");

  if (previousPassword === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = previousPassword;
  if (previousSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = previousSecret;

  console.log("session.test.ts: OK");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
