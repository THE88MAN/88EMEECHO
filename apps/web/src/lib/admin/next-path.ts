/** Chemin de retour après connexion : uniquement une page admin du même site. */

export function safeAdminNext(raw: string | null | undefined): string {
  if (!raw) return "/admin";
  try {
    const url = new URL(raw, "https://echo.invalid");
    if (url.origin !== "https://echo.invalid") return "/admin";
    if (url.username || url.password) return "/admin";
    if (!url.pathname.startsWith("/admin")) return "/admin";
    if (url.pathname.startsWith("//")) return "/admin";
    return `${url.pathname}${url.search}`;
  } catch {
    return "/admin";
  }
}
