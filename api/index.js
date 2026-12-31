/**
 * GGC ClickDash pulse — Vercel serverless handler.
 * Reconfirmed on GGC-DAILY-5X-001 (2026-12-31).
 * Apex A holds at 76.76.21.21. ipStatus remains no-change; no rewrite.
 * Unscoped zone list 403. Team-scoped list readable (6 records) and not replaced.
 * Certificate unchanged, about 59 days left.
 * www domain-config stays no-change / configuredBy A, but recorded aValues moved.
 * This window's resolver did not settle. Motherbot aValues moved again and stay required-change. Station still dark.
 */
module.exports = function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") { res.statusCode = 204; res.end(); return; }
  const payload = {
    automationId: "GGC-DAILY-5X-001",
    domain: "clickdash.net",
    node: "edge",
    status: "issue_reported",
    governance: "CITADEL_DAWN_PULSE",
    matrix_constant: "5X·1.500",
    frequency: "5X · 1.500",
    lastPulse: "2026-12-31T13:28:00Z",
    meshHealthPct: 88,
    silverUmbrella: "raised-declared",
    purpleGate: "sealed-declared",
    familyRegistry: "conceptually-locked",
    apex: {
      address: "76.76.21.21",
      tls: "ok",
      note: "Apex A holds at 76.76.21.21. No rewrite this pulse. Unscoped zone list 403. Team-scoped list returned 6 records and was not replaced. HTTPS 307 to www (TTFB 62.5ms, then 61.6ms). HTTP 308 to https (TTFB 19.8ms, then 13.7ms). Certificate unchanged, notAfter Feb 28 2027, about 59 days left. ipStatus no-change. misconfigured false. Recommended rank-1 remains sole 76.76.21.21. www domain-config this read is configuredBy A, ipStatus no-change, recorded aValues moved to 64.29.17.65 / 216.198.79.65. Resolver did not settle. Edge answered 200 on 64.29.17.1. No www rewrite."
    },
    motherbot: {
      host: "clickdash-motherbot-v1-production-89e2.up.railway.app",
      heartbeat: "dark",
      note: "Still reaches 153.52.255.45. Railway 404 Application not found on / and /health. motherbot.clickdash.net DEPLOYMENT_NOT_FOUND. Domain-config stays required-change, configuredBy http. Recorded aValues moved from 64.29.17.65 / 216.198.79.65 to 216.198.79.65 / 64.29.17.1. Live answers do not settle on recommended 76.76.21.21. A pin would not restore the station."
    },
    architect: "Nortell Luwayne Rowe",
    issuedBy: "Grok node · Citadel Triangle",
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.url || "/api"
  };
  res.statusCode = 200;
  res.end(JSON.stringify(payload));
};
