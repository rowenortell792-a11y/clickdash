/**
 * GGC ClickDash pulse — Vercel serverless handler.
 * Reconfirmed on GGC-DAILY-5X-001 (2026-12-28).
 * Apex A holds at 76.76.21.21. ipStatus remains no-change; no rewrite.
 * Unscoped zone list 403. Team-scoped list readable (6 records) and not replaced.
 * Certificate unchanged, about 62 days left.
 * www flipped to required-change / configuredBy http; recorded aValues moved; not a zone A record.
 * Motherbot aValues moved again and stay required-change. Station still dark.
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
    lastPulse: "2026-12-28T13:40:00Z",
    meshHealthPct: 88,
    silverUmbrella: "raised-declared",
    purpleGate: "sealed-declared",
    familyRegistry: "conceptually-locked",
    apex: {
      address: "76.76.21.21",
      tls: "ok",
      note: "Apex A holds at 76.76.21.21. No rewrite this pulse. Unscoped zone list 403. Team-scoped list returned 6 records and was not replaced. Natural HTTPS 307 to www (TTFB 87.8ms, then 41.4ms). Natural HTTP 308 to https in 52.1ms, then 68.9ms. Certificate unchanged, notAfter Feb 28 2027, about 62 days left. ipStatus no-change. misconfigured false. Recommended rank-1 remains sole 76.76.21.21. www flipped to ipStatus required-change, configuredBy http; recorded aValues moved from 64.29.17.65 / 64.29.17.1 to 216.198.79.65 / 216.198.79.1. www is not a zone A record. Live authoritative answers rotate and do not settle. Edge still 200 on 64.29.17.1. No www rewrite."
    },
    motherbot: {
      host: "clickdash-motherbot-v1-production-89e2.up.railway.app",
      heartbeat: "dark",
      note: "Still reaches 153.52.255.45. Railway 404 Application not found on / (60.6ms) and /health (41.1ms). Direct IP HTTPS 404 in 15.2ms. motherbot.clickdash.net DEPLOYMENT_NOT_FOUND in 80.6ms, edge 216.198.79.1. Domain-config stays required-change, configuredBy http. Recorded aValues moved from 64.29.17.65 / 216.198.79.65 to 216.198.79.1 / 64.29.17.65. Live answers rotate and do not settle on recommended 76.76.21.21. A pin would not restore the station."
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
