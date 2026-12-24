export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { hydrateDocuments } = await import("@/lib/persist/file-store");
    await hydrateDocuments();
    const { startVeilleScheduler } = await import("@/lib/veille/scheduler");
    startVeilleScheduler();
  }
}
