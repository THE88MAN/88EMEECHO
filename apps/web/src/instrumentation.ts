export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startVeilleScheduler } = await import("@/lib/veille/scheduler");
    startVeilleScheduler();
  }
}
