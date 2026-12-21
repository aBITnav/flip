/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Flip Studio — 1,000-Card Catalog Engine (100 Archetypes × 10 Skins × 10 Domains)
   Deterministic, zero-dependency generator powering both Browser UI & catalog.json
   ========================================================================== */

(function (root) {
  "use strict";

  const FLIP_SKINS = [
    {
      id: "material3",
      className: "skin-material3",
      name: "Material 3",
      short: "M3",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      accent: "#6366f1",
      desc: "Tonal elevation, pill geometry & MD3 emphasized deceleration"
    },
    {
      id: "glass",
      className: "skin-glass",
      name: "Liquid Glass",
      short: "Glass",
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      accent: "#38bdf8",
      desc: "High-blur translucent acrylic with razor specular rim"
    },
    {
      id: "neumorph",
      className: "skin-neumorph",
      name: "Neumorphic Soft",
      short: "Neumorph",
      curve: "cubic-bezier(0.25, 0.9, 0.3, 1)",
      accent: "#94a3b8",
      desc: "Dual opposing sculptural shadows & tactile pillow radius"
    },
    {
      id: "brutalist",
      className: "skin-brutalist",
      name: "Neo-Brutalist",
      short: "Brutalist",
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      accent: "#facc15",
      desc: "Sharp 3px ink framing, hard offset shadow & mechanical snap"
    },
    {
      id: "cyber",
      className: "skin-cyber",
      name: "Cyber Neon",
      short: "Cyber",
      curve: "cubic-bezier(0.34, 1.38, 0.64, 1)",
      accent: "#22d3ee",
      desc: "Electric cyan/magenta rim halo, scanlines & spring kick"
    },
    {
      id: "minimal",
      className: "skin-minimal",
      name: "Swiss Minimal",
      short: "Minimal",
      curve: "cubic-bezier(0.19, 1, 0.22, 1)",
      accent: "#e2e8f0",
      desc: "Ultra-clean hairline borders & calm Swiss typographic rhythm"
    },
    {
      id: "clay",
      className: "skin-clay",
      name: "Claymorphic 3D",
      short: "Clay",
      curve: "cubic-bezier(0.34, 1.52, 0.64, 1)",
      accent: "#f472b6",
      desc: "Inflated 28px plush geometry with playful spring bounce"
    },
    {
      id: "terminal",
      className: "skin-terminal",
      name: "Terminal Mono",
      short: "Terminal",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      accent: "#4ade80",
      desc: "Phosphor CRT rim, dashed dividers & monospace precision"
    },
    {
      id: "aurora",
      className: "skin-aurora",
      name: "Aurora Mesh",
      short: "Aurora",
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      accent: "#a78bfa",
      desc: "Prismatic rim luminescence & animated chromatic sheen"
    },
    {
      id: "editorial",
      className: "skin-editorial",
      name: "Editorial Serif",
      short: "Editorial",
      curve: "cubic-bezier(0.25, 0.85, 0.35, 1)",
      accent: "#fbbf24",
      desc: "Classic serif display typography & double-ruled gold borders"
    }
  ];

  const FLIP_USE_CASES = [
    { id: "all", name: "All Use Cases" },
    { id: "ai-agentic", name: "AI & Agentic" },
    { id: "saas-cloud", name: "SaaS & Cloud" },
    { id: "fintech-banking", name: "Fintech & Banking" },
    { id: "developer-ide", name: "Developer & IDE" },
    { id: "ecommerce", name: "E-Commerce" },
    { id: "media-audio", name: "Media & Audio" },
    { id: "analytics-data", name: "Analytics & Data" },
    { id: "gaming-3d", name: "Gaming & 3D" },
    { id: "mobile-os", name: "Mobile & OS" },
    { id: "editorial-brand", name: "Editorial & Brand" }
  ];

  const REAL_USE_CASES = FLIP_USE_CASES.filter((u) => u.id !== "all");

  // Map native archetype categories to matching use-case domains so original bespoke SVGs shine
  const NATIVE_CATEGORY_TO_USECASE = {
    fintech: "fintech-banking",
    developer: "developer-ide",
    commerce: "ecommerce",
    gaming: "gaming-3d",
    editorial: "editorial-brand"
  };

  /* ------------------------------------------------------------------------
     100 Bespoke Domain Front/Back Content Blueprints (10 per Use Case)
     Including authentic AI & Agentic front ↔ back card patterns!
     ------------------------------------------------------------------------ */
  const DOMAIN_BLUEPRINTS = {
    "ai-agentic": [
      {
        label: "Prompt ↔ Eval Score",
        frontBadge: "PROMPT · v4.2",
        frontTag: "1.4k TOK",
        frontTitle: "System Prompt Card",
        frontSub: "Structured chain-of-thought rubric with strict JSON output guard.",
        frontMetrics: [["Model", "Gemini 2.5"], ["Temp", "0.15"]],
        frontFoot: ["evals/reasoning.yaml", "EVAL →"],
        backBadge: "EVAL · PASS",
        backTag: "98.4% ACC",
        backTitle: "Eval Score Report",
        backMetrics: [["Pass@1", "98.4%"], ["Grounded", "99.1%"], ["P95", "410ms"], ["Cost", "$0.002"]],
        backBar: 98,
        backFoot: ["512 golden test cases", "AI EVAL"]
      },
      {
        label: "Agent Spec ↔ Tool Perms",
        frontBadge: "AGENT SPEC",
        frontTag: "AUTONOMOUS",
        frontTitle: "Release Triage Agent",
        frontSub: "Diagnoses CI flakes, drafts PR fixes & escalates P0 regressions.",
        frontMetrics: [["Planner", "ReAct"], ["Max Steps", "16"]],
        frontFoot: ["sandbox: isolated-v2", "PERMS →"],
        backBadge: "TOOL RBAC",
        backTag: "LEAST PRIV",
        backTitle: "Tool Permissions",
        backList: [["git.read_diff", "ALLOW"], ["ci.rerun_job", "ALLOW"], ["prod.deploy", "DENY"]],
        backFoot: ["Human approval on writes", "RBAC"]
      },
      {
        label: "RAG Chunk ↔ Citations",
        frontBadge: "RAG CHUNK",
        frontTag: "COS 0.94",
        frontTitle: "Vector Context #418",
        frontSub: "“Zero-downtime blue/green cutover requires draining pools for 45s.”",
        frontMetrics: [["Index", "HNSW"], ["Tokens", "384"]],
        frontFoot: ["rerank: cross-encoder-v3", "SOURCE →"],
        backBadge: "PROVENANCE",
        backTag: "VERIFIED",
        backTitle: "Citation Metadata",
        backMetrics: [["Doc", "runbook.md"], ["Section", "§4.2"], ["SHA", "9f3a1c"], ["Page", "p. 19"]],
        backBar: 94,
        backFoot: ["Synced 4m ago · Grounded", "RAG"]
      },
      {
        label: "Workflow Node ↔ JSON Schema",
        frontBadge: "WORKFLOW NODE",
        frontTag: "STEP 03/07",
        frontTitle: "Parallel Fan-Out",
        frontSub: "Dispatches 6 specialist subagents with deterministic merge barrier.",
        frontMetrics: [["Retry", "3× Exp"], ["Timeout", "45s"]],
        frontFoot: ["dag://pipeline/review", "SCHEMA →"],
        backBadge: "JSON SCHEMA",
        backTag: "STRICT",
        backTitle: "I/O Contract",
        backCode: `{"node":"fanout","ok":true,\n "outputs":{"score":"number",\n "citations":"string[]"}}`,
        backFoot: ["Draft-2020-12 validated", "DAG"]
      },
      {
        label: "Model Card ↔ Benchmarks",
        frontBadge: "MODEL CARD",
        frontTag: "1M CTX",
        frontTitle: "Multimodal Pro-2.5",
        frontSub: "Native text, vision, audio & tool-use reasoning in a single pass.",
        frontMetrics: [["Context", "1,048k"], ["Tools", "Parallel"]],
        frontFoot: ["weights: fp8-quant", "BENCH →"],
        backBadge: "BENCHMARKS",
        backTag: "LIVE SLA",
        backTitle: "Latency & Cost",
        backMetrics: [["TTFT", "240ms"], ["Speed", "142 tok/s"], ["In/1M", "$1.25"], ["Out/1M", "$5.00"]],
        backBar: 92,
        backFoot: ["US-Central + EU-West", "LLM"]
      },
      {
        label: "MCP Server ↔ OAuth Scopes",
        frontBadge: "MCP SERVER",
        frontTag: "14 TOOLS",
        frontTitle: "Workspace MCP Bridge",
        frontSub: "Typed stdio & Streamable HTTP bridge for repo, issue & doc ops.",
        frontMetrics: [["Protocol", "2025-03"], ["Health", "99.98%"]],
        frontFoot: ["mcp://studio.local", "SCOPES →"],
        backBadge: "OAUTH 2.1",
        backTag: "PKCE",
        backTitle: "Granted Scopes",
        backList: [["repo.read", "GRANTED"], ["issues.write", "PROMPT"], ["secrets.raw", "BLOCKED"]],
        backFoot: ["Short-lived 15m token", "MCP"]
      },
      {
        label: "Guardrail ↔ Red-Team Audit",
        frontBadge: "GUARDRAIL",
        frontTag: "ACTIVE",
        frontTitle: "Prompt Injection Shield",
        frontSub: "Dual-classifier boundary blocking indirect tool hijacks & PII leaks.",
        frontMetrics: [["Latency", "+12ms"], ["Mode", "Enforce"]],
        frontFoot: ["policy: enterprise-v5", "AUDIT →"],
        backBadge: "RED-TEAM",
        backTag: "0 BREACH",
        backTitle: "Audit Telemetry",
        backMetrics: [["Blocked", "99.7%"], ["FP Rate", "0.08%"], ["Probes", "12.4k"], ["SOC2", "Type II"]],
        backBar: 99,
        backFoot: ["Last red-team: today", "SAFE"]
      },
      {
        label: "Memory Graph ↔ Recall",
        frontBadge: "MEMORY GRAPH",
        frontTag: "EPISODIC",
        frontTitle: "Session Entity Store",
        frontSub: "Links user preferences, repo decisions & resolved bugs across turns.",
        frontMetrics: [["Nodes", "4,820"], ["Decay", "30d LRU"]],
        frontFoot: ["namespace: user/core", "RECALL →"],
        backBadge: "RECALL@10",
        backTag: "96.2%",
        backTitle: "Vector Recall Stats",
        backMetrics: [["Dim", "1536d"], ["efSearch", "128"], ["P50", "8.4ms"], ["HitRate", "96.2%"]],
        backBar: 96,
        backFoot: ["Hybrid BM25 + Cosine", "MEM"]
      },
      {
        label: "Router ↔ Handoff Trace",
        frontBadge: "AGENT ROUTER",
        frontTag: "SWARM",
        frontTitle: "Intent Orchestrator",
        frontSub: "Routes coding, UI, SQL & research intents to optimal specialist.",
        frontMetrics: [["Routes", "8 Agents"], ["Fallback", "Self"]],
        frontFoot: ["budget: 64k tokens", "TRACE →"],
        backBadge: "HANDOFF TRACE",
        backTag: "3 HOPS",
        backTitle: "Execution Span",
        backList: [["01. Planner", "180ms"], ["02. Coder", "1.42s"], ["03. Verifier", "420ms"]],
        backFoot: ["Trace #tr_88a1 · OK", "TRACE"]
      },
      {
        label: "Tool Call ↔ Sandbox Diff",
        frontBadge: "TOOL CALL",
        frontTag: "PATCH",
        frontTitle: "apply_patch(auth.ts)",
        frontSub: "Rotates PKCE verifier and adds clock-skew tolerance in token check.",
        frontMetrics: [["Files", "2 edited"], ["Checks", "Running"]],
        frontFoot: ["sandbox: ephem-vm", "DIFF →"],
        backBadge: "VERIFIED DIFF",
        backTag: "42/42 PASS",
        backTitle: "Sandbox Summary",
        backCode: `+ skewMs: 30_000\n- ttl: 3600\n✓ vitest: 42 passed (1.1s)`,
        backFoot: ["Zero lint warnings", "DIFF"]
      }
    ],

    "saas-cloud": [
      {
        label: "Pricing Tier ↔ SLA Limits",
        frontBadge: "SCALE PLAN",
        frontTag: "$79 / MO",
        frontTitle: "Enterprise Workspace",
        frontSub: "Unlimited seats, SSO/SAML, audit logs & dedicated regional cluster.",
        frontMetrics: [["Seats", "Unlimited"], ["Uptime", "99.99%"]],
        frontFoot: ["Annual saves 20%", "SLA →"],
        backBadge: "SLA QUOTAS",
        backTag: "GUARANTEED",
        backTitle: "Resource Quotas",
        backMetrics: [["API/min", "50k"], ["Storage", "5 TB"], ["RTO", "< 15m"], ["Support", "24/7"]],
        backBar: 99,
        backFoot: ["SOC2 + ISO27001", "CLOUD"]
      },
      {
        label: "Feature Flag ↔ Rollout Ring",
        frontBadge: "FEATURE FLAG",
        frontTag: "CANARY",
        frontTitle: "edge_kv_cache_v3",
        frontSub: "Progressive percentage rollout with automatic error-budget rollback.",
        frontMetrics: [["Ring", "25% Prod"], ["Errors", "0.00%"]],
        frontFoot: ["env: production-global", "RING →"],
        backBadge: "ROLLOUT RULES",
        backTag: "HEALTHY",
        backTitle: "Targeting Matrix",
        backList: [["Internal Staff", "100%"], ["Beta Orgs", "100%"], ["Global Traffic", "25%"]],
        backFoot: ["Auto-promote in 2h", "FLAGS"]
      },
      {
        label: "Edge Cluster ↔ Failover",
        frontBadge: "EDGE MESH",
        frontTag: "38 POPs",
        frontTitle: "Global Anycast Grid",
        frontSub: "Sub-25ms TLS termination across North America, EMEA & APAC.",
        frontMetrics: [["P50", "14ms"], ["Load", "41%"]],
        frontFoot: ["bgp: active-active", "STATUS →"],
        backBadge: "FAILOVER READY",
        backTag: "GREEN",
        backTitle: "Regional Latency",
        backMetrics: [["iad-1", "11ms"], ["fra-1", "16ms"], ["sin-1", "21ms"], ["syd-1", "24ms"]],
        backBar: 88,
        backFoot: ["Zero packet loss", "EDGE"]
      },
      {
        label: "Webhook ↔ Delivery Log",
        frontBadge: "WEBHOOK",
        frontTag: "HMAC-256",
        frontTitle: "invoice.paid Hook",
        frontSub: "Signed event delivery with exponential backoff & dead-letter queue.",
        frontMetrics: [["Success", "99.94%"], ["Retries", "5×"]],
        frontFoot: ["POST /api/billing/hook", "LOGS →"],
        backBadge: "DELIVERY LOG",
        backTag: "200 OK",
        backTitle: "Recent Events",
        backList: [["evt_91a · 200 OK", "84ms"], ["evt_90f · 200 OK", "91ms"], ["evt_89d · 200 OK", "76ms"]],
        backFoot: ["Signature verified", "HOOK"]
      },
      {
        label: "SSO Identity ↔ SAML Meta",
        frontBadge: "ZERO TRUST",
        frontTag: "SAML 2.0",
        frontTitle: "Okta + SCIM Sync",
        frontSub: "Automated provisioning, group RBAC mapping & hardware passkeys.",
        frontMetrics: [["Users", "1,420"], ["MFA", "100%"]],
        frontFoot: ["idp: acme.okta.com", "CERT →"],
        backBadge: "SCIM SYNC",
        backTag: "VALID 312d",
        backTitle: "Directory Health",
        backMetrics: [["Synced", "2m ago"], ["Groups", "28"], ["Passkey", "94%"], ["Drift", "0"]],
        backBar: 94,
        backFoot: ["X.509 cert auto-rotates", "IAM"]
      },
      {
        label: "K8s Pod ↔ Autoscale Spec",
        frontBadge: "KUBERNETES",
        frontTag: "HPA v2",
        frontTitle: "inference-gateway",
        frontSub: "Horizontal autoscaling driven by p95 queue depth & GPU utilization.",
        frontMetrics: [["Pods", "18 / 40"], ["CPU", "54%"]],
        frontFoot: ["ns: prod-core", "YAML →"],
        backBadge: "HPA POLICY",
        backTag: "STABLE",
        backTitle: "Scaling Bounds",
        backCode: `minReplicas: 8\nmaxReplicas: 40\ntargetQueueDepth: 12`,
        backFoot: ["Zero OOMKills (30d)", "K8S"]
      },
      {
        label: "DB Replica ↔ Query Plan",
        frontBadge: "POSTGRES 17",
        frontTag: "PRIMARY",
        frontTitle: "Multi-AZ Read Pool",
        frontSub: "Connection pooling with instant read-replica routing & PITR backups.",
        frontMetrics: [["Lag", "1.2ms"], ["Cache", "99.4%"]],
        frontFoot: ["pool: pgbouncer-tx", "STATS →"],
        backBadge: "QUERY HEALTH",
        backTag: "INDEXED",
        backTitle: "Replica Telemetry",
        backMetrics: [["QPS", "14.2k"], ["Locks", "0"], ["WAL", "18 MB/s"], ["PITR", "35d"]],
        backBar: 97,
        backFoot: ["Encrypted AES-256", "SQL"]
      },
      {
        label: "Incident Card ↔ Postmortem",
        frontBadge: "INCIDENT #402",
        frontTag: "RESOLVED",
        frontTitle: "DNS TTL Spike",
        frontSub: "Mitigated elevated lookup latency in eu-west via secondary resolver.",
        frontMetrics: [["MTTR", "11m"], ["Impact", "0.3%"]],
        frontFoot: ["sev: SEV-3", "RCA →"],
        backBadge: "POSTMORTEM",
        backTag: "CLOSED",
        backTitle: "Action Items",
        backList: [["Pin coreDNS cache", "DONE"], ["Add synthetic probe", "DONE"], ["Dual NS failover", "DONE"]],
        backFoot: ["Zero customer SLA breach", "SRE"]
      },
      {
        label: "API Gateway ↔ Rate Quota",
        frontBadge: "API GATEWAY",
        frontTag: "v2.8",
        frontTitle: "Token Bucket Edge",
        frontSub: "Per-tenant burst control, schema validation & JWT introspection.",
        frontMetrics: [["RPS", "84.5k"], ["429s", "0.02%"]],
        frontFoot: ["edge-router-v4", "LIMITS →"],
        backBadge: "QUOTA TIERS",
        backTag: "ACTIVE",
        backTitle: "Tenant Caps",
        backMetrics: [["Free", "60/m"], ["Pro", "2.5k/m"], ["Scale", "50k/m"], ["Burst", "2×"]],
        backBar: 84,
        backFoot: ["Redis sliding window", "API"]
      },
      {
        label: "Backup Snapshot ↔ Restore",
        frontBadge: "SNAPSHOT",
        frontTag: "IMMUTABLE",
        frontTitle: "Cross-Region Vault",
        frontSub: "Hourly incremental snapshots with cryptographic integrity checks.",
        frontMetrics: [["Size", "1.8 TB"], ["Verified", "100%"]],
        frontFoot: ["s3://vault-dr-eu", "DR →"],
        backBadge: "RESTORE TEST",
        backTag: "PASSED",
        backTitle: "Recovery Drill",
        backMetrics: [["RPO", "< 60s"], ["RTO", "4m 18s"], ["Checksum", "SHA256"], ["Lock", "WORM"]],
        backBar: 100,
        backFoot: ["Last drill: 6h ago", "VAULT"]
      }
    ],

    "fintech-banking": [
      {
        label: "Metal Card ↔ Dynamic CVV",
        frontBadge: "BLACK TITANIUM",
        frontTag: "VIRTUAL",
        frontTitle: "•••• 8842 · CORP",
        frontSub: "Zero-FX corporate treasury card with per-merchant spend locks.",
        frontMetrics: [["Limit", "$50,000"], ["FX Fee", "0.00%"]],
        frontFoot: ["Tap to reveal CVV", "CVV →"],
        backBadge: "ROTATING CVV",
        backTag: "59m TTL",
        backTitle: "Security Credentials",
        backMetrics: [["CVV", "742"], ["EXP", "09/29"], ["3DS", "Biometric"], ["Freeze", "Off"]],
        backBar: 100,
        backFoot: ["PCI-DSS Level 1", "CARD"]
      },
      {
        label: "Wire Rail ↔ SWIFT Audit",
        frontBadge: "INSTANT WIRE",
        frontTag: "FEDNOW",
        frontTitle: "$128,450.00 USD",
        frontSub: "Real-time settlement cleared with automated sanctions screening.",
        frontMetrics: [["Rail", "FedNow"], ["Fee", "$0.00"]],
        frontFoot: ["ref: TXN-992041", "AUDIT →"],
        backBadge: "SETTLED",
        backTag: "T+0 SEC",
        backTitle: "Compliance Trail",
        backList: [["OFAC Check", "CLEAR"], ["IBAN Match", "VERIFIED"], ["Ledger Hash", "0x4c9e"]],
        backFoot: ["Immutable double-entry", "WIRE"]
      },
      {
        label: "Portfolio ↔ Risk Metrics",
        frontBadge: "PORTFOLIO",
        frontTag: "+18.4% YTD",
        frontTitle: "Core Index + T-Bills",
        frontSub: "Automated tax-loss harvesting with daily drift rebalancing.",
        frontMetrics: [["NAV", "$412.8k"], ["Yield", "4.85%"]],
        frontFoot: ["Rebalanced 1d ago", "RISK →"],
        backBadge: "RISK PROFILE",
        backTag: "SHARPE 1.9",
        backTitle: "Factor Breakdown",
        backMetrics: [["Beta", "0.78"], ["MaxDD", "-6.4%"], ["Alpha", "+2.1%"], ["Vol", "9.2%"]],
        backBar: 86,
        backFoot: ["Informational telemetry", "RISK"]
      },
      {
        label: "Treasury Vault ↔ Yield Split",
        frontBadge: "TREASURY",
        frontTag: "5.12% APY",
        frontTitle: "4-Week T-Bill Ladder",
        frontSub: "Auto-rolling sovereign liquidity with same-day sweep availability.",
        frontMetrics: [["Balance", "$2.45M"], ["FDIC", "Swept"]],
        frontFoot: ["Maturity: Thu 14:00", "LADDER →"],
        backBadge: "MATURITY SPLIT",
        backTag: "4 RUNGS",
        backTitle: "Liquidity Schedule",
        backList: [["Rung 1 (7d)", "$612k"], ["Rung 2 (14d)", "$612k"], ["Rung 3-4", "$1.22M"]],
        backFoot: ["Zero lockup penalty", "YIELD"]
      },
      {
        label: "Fraud Alert ↔ Device Signal",
        frontBadge: "FRAUD SHIELD",
        frontTag: "SCORE 0.04",
        frontTitle: "Low-Risk Checkout",
        frontSub: "Velocity, ASN reputation & behavioral biometrics verified in 18ms.",
        frontMetrics: [["Decision", "APPROVE"], ["Latency", "18ms"]],
        frontFoot: ["merchant: CloudHost", "SIGNALS →"],
        backBadge: "RISK SIGNALS",
        backTag: "CLEAN",
        backTitle: "Verification Matrix",
        backMetrics: [["Device", "Known"], ["Geo", "Match"], ["AVS", "Exact"], ["CVV", "Pass"]],
        backBar: 96,
        backFoot: ["ML Ensemble v9", "SAFE"]
      },
      {
        label: "FX Quote ↔ Spread Breakdown",
        frontBadge: "FX DESK",
        frontTag: "INTERBANK",
        frontTitle: "USD → EUR · 0.9184",
        frontSub: "Locked 30-second institutional quote with transparent mid-market rate.",
        frontMetrics: [["Send", "$10,000"], ["Receive", "€9,184"]],
        frontFoot: ["Spread: 4 bps", "FEES →"],
        backBadge: "RATE LOCK",
        backTag: "30s TTL",
        backTitle: "Execution Breakdown",
        backMetrics: [["Mid", "0.9188"], ["Spread", "0.04%"], ["Wire", "$0"], ["ETA", "2 min"]],
        backBar: 95,
        backFoot: ["SEPA Instant rail", "FX"]
      },
      {
        label: "Invoice Pay ↔ Escrow Proof",
        frontBadge: "B2B ESCROW",
        frontTag: "NET-0",
        frontTitle: "Invoice #INV-2084",
        frontSub: "Milestone-gated payout releasing instantly on signed delivery.",
        frontMetrics: [["Amount", "$24,800"], ["Status", "Funded"]],
        frontFoot: ["Acme Design Studio", "PROOF →"],
        backBadge: "ESCROW PROOF",
        backTag: "RELEASED",
        backTitle: "Audit Receipt",
        backCode: `escrow: esc_8812f\nsigner: 0x91e...a42\nstatus: SETTLED_FINAL`,
        backFoot: ["Auto-synced to Xero", "PAY"]
      },
      {
        label: "Hardware Vault ↔ Multisig",
        frontBadge: "CUSTODY",
        frontTag: "3-OF-5",
        frontTitle: "Cold Treasury Vault",
        frontSub: "MPC threshold signatures with 24h timelock & policy whitelists.",
        frontMetrics: [["Quorum", "3 / 5"], ["HSM", "FIPS-3"]],
        frontFoot: ["policy: corp-treasury", "KEYS →"],
        backBadge: "SIGNER QUORUM",
        backTag: "3 SIGNED",
        backTitle: "Hardware Attestation",
        backList: [["CFO YubiKey", "SIGNED"], ["CTO Enclave", "SIGNED"], ["Audit HSM", "SIGNED"]],
        backFoot: ["Zero single point of failure", "MPC"]
      },
      {
        label: "Expense Card ↔ Receipt OCR",
        frontBadge: "EXPENSE",
        frontTag: "MATCHED",
        frontTitle: "Delta Air Lines · $642",
        frontSub: "Auto-categorized travel spend with instant policy compliance check.",
        frontMetrics: [["GL Code", "6210"], ["Tax", "Deduct"]],
        frontFoot: ["Trip: Q4 Summit", "OCR →"],
        backBadge: "RECEIPT OCR",
        backTag: "99.8% CONF",
        backTitle: "Extracted Line Items",
        backList: [["Base Fare (SFO-JFK)", "$578.00"], ["Taxes & Carrier", "$64.00"], ["Policy Check", "PASS"]],
        backFoot: ["Exported to NetSuite", "OCR"]
      },
      {
        label: "Credit Line ↔ Utilization",
        frontBadge: "REVOLVING",
        frontTag: "PRIME+1%",
        frontTitle: "Working Capital Line",
        frontSub: "Instant drawdowns tied to real-time ARR & verified receivables.",
        frontMetrics: [["Drawn", "$120k"], ["Avail", "$380k"]],
        frontFoot: ["Utilization: 24%", "TERMS →"],
        backBadge: "COVENANT OK",
        backTag: "TIER A",
        backTitle: "Facility Metrics",
        backMetrics: [["Cap", "$500k"], ["Used", "24%"], ["DSCR", "3.4×"], ["Draw", "Instant"]],
        backBar: 76,
        backFoot: ["Zero prepayment fee", "CREDIT"]
      }
    ],

    "developer-ide": [
      {
        label: "PR Review ↔ Diff Summary",
        frontBadge: "PR #1428",
        frontTag: "+214 −68",
        frontTitle: "feat: 3D spring physics",
        frontSub: "Replaces legacy RAF loop with hardware-accelerated CSS curves.",
        frontMetrics: [["Checks", "12/12"], ["Reviews", "2 LGTM"]],
        frontFoot: ["branch: perf/gpu-flip", "DIFF →"],
        backBadge: "CI GREEN",
        backTag: "MERGEABLE",
        backTitle: "Impact Breakdown",
        backCode: `bundle: -14.2 KB gzip\nfps:    60.0 (p99 16.4ms)\ntests:  148 passed`,
        backFoot: ["Squash & Merge ready", "GIT"]
      },
      {
        label: "API Endpoint ↔ cURL Spec",
        frontBadge: "POST /v2",
        frontTag: "200 OK",
        frontTitle: "Create Flip Deck",
        frontSub: "Persists a composed card layout and returns an embeddable CDN URL.",
        frontMetrics: [["P95", "34ms"], ["Auth", "Bearer"]],
        frontFoot: ["OpenAPI 3.1 typed", "CURL →"],
        backBadge: "SNIPPET",
        backTag: "JSON",
        backTitle: "cURL Example",
        backCode: `curl -X POST /v2/decks \\\n -H "Authorization: Bearer $K" \\\n -d '{"skin":"glass"}'`,
        backFoot: ["Idempotency-Key supported", "API"]
      },
      {
        label: "Build Pipeline ↔ Timings",
        frontBadge: "CI / CD",
        frontTag: "1m 18s",
        frontTitle: "Mainline Release #892",
        frontSub: "Lint, typecheck, Playwright visual diff & edge artifact publish.",
        frontMetrics: [["Cache", "94% Hit"], ["Status", "PASS"]],
        frontFoot: ["commit: 9eaee80", "STAGES →"],
        backBadge: "STAGE TIMING",
        backTag: "FAST",
        backTitle: "Job Breakdown",
        backList: [["Typecheck + Lint", "14s"], ["Unit + DOM Suite", "29s"], ["Edge Deploy", "35s"]],
        backFoot: ["Artifact signed SLSA-3", "CI"]
      },
      {
        label: "Env Secret ↔ Rotation Log",
        frontBadge: "VAULT KEY",
        frontTag: "AES-GCM",
        frontTitle: "STRIPE_WEBHOOK_KEY",
        frontSub: "Scoped strictly to billing-worker with zero plaintext disk writes.",
        frontMetrics: [["Version", "v14"], ["Age", "12 days"]],
        frontFoot: ["Auto-rotates every 30d", "AUDIT →"],
        backBadge: "ROTATION LOG",
        backTag: "VERIFIED",
        backTitle: "Access Audit",
        backMetrics: [["Reads", "1,024"], ["Denied", "0"], ["Lease", "5m"], ["KMS", "HSM"]],
        backBar: 100,
        backFoot: ["Zero leaked patterns", "SEC"]
      },
      {
        label: "Stack Trace ↔ Root Cause",
        frontBadge: "EXCEPTION",
        frontTag: "P1 FIXED",
        frontTitle: "TypeError: null target",
        frontSub: "Guarded detached shadow-root listener during rapid route unmount.",
        frontMetrics: [["Events", "0 (24h)"], ["Fix", "v3.1.4"]],
        frontFoot: ["src/scene.ts:142", "PATCH →"],
        backBadge: "ROOT CAUSE",
        backTag: "PATCHED",
        backTitle: "Regression Test",
        backCode: `if (!el?.isConnected) return;\n// Added unmount spec\nexpect(cleanup).toHaveBeenCalled()`,
        backFoot: ["Verified in staging", "BUG"]
      },
      {
        label: "Package Card ↔ Bundle Cost",
        frontBadge: "NPM PKG",
        frontTag: "0 DEPS",
        frontTitle: "@eabhi/flip-3d",
        frontSub: "Tree-shakable Web Component + CSS3 flip primitives with strict types.",
        frontMetrics: [["Gzip", "2.4 KB"], ["License", "MIT"]],
        frontFoot: ["ESM + Custom Elements", "SIZE →"],
        backBadge: "BUNDLE AUDIT",
        backTag: "A+ GRADE",
        backTitle: "Performance Budget",
        backMetrics: [["Parse", "0.4ms"], ["CSS", "1.8 KB"], ["JS", "0.6 KB"], ["Deps", "0"]],
        backBar: 99,
        backFoot: ["Zero runtime overhead", "PKG"]
      },
      {
        label: "Docker Image ↔ CVE Scan",
        frontBadge: "CONTAINER",
        frontTag: "DISTROLESS",
        frontTitle: "api-edge:2.14-alpine",
        frontSub: "Minimal non-root multi-arch OCI image built via BuildKit SBOM.",
        frontMetrics: [["Size", "28 MB"], ["Arch", "arm/x64"]],
        frontFoot: ["digest: sha256:88f1", "SBOM →"],
        backBadge: "CVE SCAN",
        backTag: "0 CRIT",
        backTitle: "Security Posture",
        backMetrics: [["Crit", "0"], ["High", "0"], ["Med", "0"], ["SBOM", "SPDX"]],
        backBar: 100,
        backFoot: ["Cosign verified", "OCI"]
      },
      {
        label: "SQL Index ↔ Explain Plan",
        frontBadge: "EXPLAIN",
        frontTag: "0.42ms",
        frontTitle: "idx_cards_skin_use",
        frontSub: "Composite covering B-Tree index eliminating sequential table scans.",
        frontMetrics: [["Rows", "36"], ["Buffers", "4 hits"]],
        frontFoot: ["Index Only Scan", "PLAN →"],
        backBadge: "QUERY PLAN",
        backTag: "100× FAST",
        backTitle: "Execution Tree",
        backCode: `Index Only Scan (cost=0.28..4.1)\n Heap Fetches: 0\n Execution Time: 0.42 ms`,
        backFoot: ["Zero temp disk spill", "DB"]
      },
      {
        label: "IDE Shortcut ↔ Keymap",
        frontBadge: "KEYMAP",
        frontTag: "MAC / WIN",
        frontTitle: "Command Palette",
        frontSub: "Jump to any file, symbol, git branch or AI refactor in milliseconds.",
        frontMetrics: [["Chord", "⌘ K"], ["Scope", "Global"]],
        frontFoot: ["Zero mouse travel", "BINDINGS →"],
        backBadge: "POWER CHORDS",
        backTag: "PRO",
        backTitle: "Quick Reference",
        backList: [["Quick Open", "⌘ P"], ["Rename Symbol", "F2"], ["Inline AI Diff", "⌘ I"]],
        backFoot: ["Vim & Emacs presets", "IDE"]
      },
      {
        label: "Design Token ↔ CSS Vars",
        frontBadge: "TOKENS",
        frontTag: "W3C DTCG",
        frontTitle: "Semantic Surface Set",
        frontSub: "Synchronized dark & light CSS variables for WCAG AAA contrast.",
        frontMetrics: [["Contrast", "12.4:1"], ["Themes", "Dark/Lt"]],
        frontFoot: ["tokens.json → styles.css", "CSS →"],
        backBadge: "CSS VARIABLES",
        backTag: "SYNCED",
        backTitle: "Exported Tokens",
        backCode: `--surface-1: #101728;\n--accent: #6366f1;\n--radius-card: 20px;`,
        backFoot: ["Zero hardcoded hexes", "DS"]
      }
    ],

    "ecommerce": [
      {
        label: "Drop Sneaker ↔ Tech Specs",
        frontBadge: "LIMITED DROP",
        frontTag: "$220",
        frontTitle: "AeroKnit Carbon 04",
        frontSub: "Full-length carbon plate with supercritical nitrogen foam midsole.",
        frontMetrics: [["Weight", "186g"], ["Drop", "8mm"]],
        frontFoot: ["Sizes US 7–13 in stock", "SPECS →"],
        backBadge: "TECH SPECS",
        backTag: "PRO RUN",
        backTitle: "Materials & Fit",
        backMetrics: [["Upper", "MonoMesh"], ["Plate", "Carbon"], ["Grip", "Vibram"], ["Fit", "True"]],
        backBar: 94,
        backFoot: ["Free 30-day wear test", "SHOP"]
      },
      {
        label: "Pro Audio ↔ Acoustic Curve",
        frontBadge: "STUDIO ANC",
        frontTag: "$349",
        frontTitle: "Planar Over-Ear X2",
        frontSub: "45mm planar magnetic drivers with lossless USB-C DAC & 48h battery.",
        frontMetrics: [["ANC", "-46 dB"], ["Battery", "48 hrs"]],
        frontFoot: ["Space Titanium finish", "AUDIO →"],
        backBadge: "ACOUSTICS",
        backTag: "HI-RES",
        backTitle: "Driver Telemetry",
        backMetrics: [["Freq", "5Hz-40k"], ["THD", "<0.1%"], ["Codec", "LDAC"], ["Mass", "268g"]],
        backBar: 97,
        backFoot: ["2-Year AppleCare-style", "GEAR"]
      },
      {
        label: "Flash Deal ↔ Coupon Reveal",
        frontBadge: "FLASH SALE",
        frontTag: "−35% OFF",
        frontTitle: "Weekend Studio Pass",
        frontSub: "Unlock exclusive creator bundle pricing before the countdown ends.",
        frontMetrics: [["Ends In", "04:18:22"], ["Left", "14 kits"]],
        frontFoot: ["Flip for promo code", "CODE →"],
        backBadge: "PROMO CODE",
        backTag: "VERIFIED",
        backTitle: "FLIPSTUDIO35",
        backList: [["Discount", "35% Off"], ["Free Express", "Included"], ["Stackable", "Loyalty"]],
        backFoot: ["Applies automatically", "DEAL"]
      },
      {
        label: "Order Card ↔ Live Tracking",
        frontBadge: "IN TRANSIT",
        frontTag: "ARRIVES TUE",
        frontTitle: "Order #ORD-84920",
        frontSub: "2 items dispatched via carbon-neutral air courier from Oakland hub.",
        frontMetrics: [["Carrier", "Express"], ["Stops", "3 / 4"]],
        frontFoot: ["Signature optional", "TRACK →"],
        backBadge: "TIMELINE",
        backTag: "ON TIME",
        backTitle: "Shipment Checkpoints",
        backList: [["Packed · Hub", "DONE"], ["Departed SFO", "DONE"], ["Out for Delivery", "NEXT"]],
        backFoot: ["SMS alerts enabled", "SHIP"]
      },
      {
        label: "Specialty Roast ↔ Brew Guide",
        frontBadge: "SINGLE ORIGIN",
        frontTag: "LIGHT ROAST",
        frontTitle: "Ethiopia Guji Natural",
        frontSub: "Tasting notes of wild blueberry, jasmine blossom & raw honey.",
        frontMetrics: [["Elev", "2,150m"], ["Bag", "340g"]],
        frontFoot: ["Roasted 48h ago", "BREW →"],
        backBadge: "POUR-OVER",
        backTag: "V60 RECIPE",
        backTitle: "Dial-In Parameters",
        backMetrics: [["Dose", "18g"], ["Water", "300ml"], ["Temp", "93°C"], ["Time", "2:45"]],
        backBar: 92,
        backFoot: ["Direct trade farm lot", "BREW"]
      },
      {
        label: "Smart Watch ↔ Sensor Suite",
        frontBadge: "TITANIUM 45",
        frontTag: "$599",
        frontTitle: "Chrono Ultra GPS",
        frontSub: "Dual-frequency L1+L5 GPS, sapphire glass & 14-day expedition cell.",
        frontMetrics: [["Water", "100m"], ["Nits", "3,000"]],
        frontFoot: ["Alpine Loop included", "SENSORS →"],
        backBadge: "BIOMETRICS",
        backTag: "CLINICAL",
        backTitle: "Hardware Array",
        backList: [["ECG + SpO2", "Gen 4"], ["Temp Sensor", "0.05°C"], ["Dive Gauge", "EN13319"]],
        backFoot: ["Offline topo maps", "TECH"]
      },
      {
        label: "Size Card ↔ Fit Guarantee",
        frontBadge: "MERINO TECH",
        frontTag: "195 GSM",
        frontTitle: "All-Weather Overshirt",
        frontSub: "Temperature-regulating merino twill with hidden magnetic placket.",
        frontMetrics: [["Fit", "Tailored"], ["Care", "Washable"]],
        frontFoot: ["Charcoal · Olive · Sand", "SIZE →"],
        backBadge: "FIT MATRIX",
        backTag: "98% KEEP",
        backTitle: "Measurements (M)",
        backMetrics: [["Chest", "41 in"], ["Sleeve", "34 in"], ["Length", "29 in"], ["Stretch", "4-Way"]],
        backBar: 96,
        backFoot: ["Instant free exchanges", "FIT"]
      },
      {
        label: "Loyalty Tier ↔ Member Perks",
        frontBadge: "PLATINUM",
        frontTag: "12,480 PTS",
        frontTitle: "VIP Member Pass",
        frontSub: "Priority early access to drops, private concierge & 4× points.",
        frontMetrics: [["Multiplier", "4× Pts"], ["Credit", "$124.80"]],
        frontFoot: ["Tier locked thru 2027", "PERKS →"],
        backBadge: "UNLOCKED",
        backTag: "ACTIVE",
        backTitle: "Member Benefits",
        backList: [["2-Hour Courier", "FREE"], ["Early Drop Access", "48 HRS"], ["Repair Program", "LIFETIME"]],
        backFoot: ["Scan at flagship store", "VIP"]
      },
      {
        label: "Bundle Kit ↔ Savings Breakdown",
        frontBadge: "CREATOR KIT",
        frontTag: "SAVE $140",
        frontTitle: "Desk Setup Essentials",
        frontSub: "Mechanical 75% board, anodized aluminum stand & coiled aviator cable.",
        frontMetrics: [["Items", "3 Included"], ["Total", "$299"]],
        frontFoot: ["Ships in 1 gift box", "ITEMS →"],
        backBadge: "IN THE BOX",
        backTag: "−32% BUNDLE",
        backTitle: "Value Breakdown",
        backList: [["75% CNC Keyboard", "$189"], ["Machined Riser", "$79"], ["Coiled Cable + Mat", "$31"]],
        backFoot: ["2-year hardware warranty", "KIT"]
      },
      {
        label: "Eco Impact ↔ Supply Chain",
        frontBadge: "TRACEABLE",
        frontTag: "NET ZERO",
        frontTitle: "Recycled Ocean Pack",
        frontSub: "Woven from 42 reclaimed marine bottles with PFAS-free weather coat.",
        frontMetrics: [["CO2e", "−64%"], ["Capacity", "24L"]],
        frontFoot: ["Certified B-Corp", "IMPACT →"],
        backBadge: "FOOTPRINT",
        backTag: "AUDITED",
        backTitle: "Lifecycle Ledger",
        backMetrics: [["Recycled", "92%"], ["Water", "−78%"], ["Repair", "Free"], ["Factory", "Fair"]],
        backBar: 95,
        backFoot: ["QR batch passport #44", "ECO"]
      }
    ],

    "media-audio": [
      {
        label: "Track Card ↔ Stem Mixer",
        frontBadge: "NOW PLAYING",
        frontTag: "24-BIT",
        frontTitle: "Midnight Synthwave",
        frontSub: "Analog Juno-106 pads layered with crisp sidechained arpeggios.",
        frontMetrics: [["BPM", "118"], ["Key", "F Minor"]],
        frontFoot: ["02:14 / 04:08 · Lossless", "STEMS →"],
        backBadge: "STEM MIXER",
        backTag: "4 CHANNELS",
        backTitle: "Isolated Tracks",
        backList: [["Drums & Sub", "0.0 dB"], ["Juno Pads", "-2.4 dB"], ["Lead Arp", "-1.2 dB"]],
        backFoot: ["Dolby Atmos Spatial", "AUDIO"]
      },
      {
        label: "Podcast Ep ↔ Chapter Notes",
        frontBadge: "EPISODE 148",
        frontTag: "54 MIN",
        frontTitle: "Designing 60fps UIs",
        frontSub: "Deep dive into compositor layers, spring physics & tactile systems.",
        frontMetrics: [["Guest", "Staff Eng"], ["Speed", "1.2×"]],
        frontFoot: ["Transcript synced", "CHAPTERS →"],
        backBadge: "CHAPTERS",
        backTag: "BOOKMARKS",
        backTitle: "Key Timestamps",
        backList: [["04:12 · GPU Layers", "JUMP"], ["21:40 · Spring Math", "JUMP"], ["43:05 · A11y Motion", "JUMP"]],
        backFoot: ["AI summary available", "POD"]
      },
      {
        label: "Cinema Reel ↔ Camera EXIF",
        frontBadge: "4K HDR10",
        frontTag: "24 FPS",
        frontTitle: "Neon Rain — Reel 07",
        frontSub: "Anamorphic night sequence shot handheld through wet Tokyo alleys.",
        frontMetrics: [["Ratio", "2.39:1"], ["Color", "ACEScct"]],
        frontFoot: ["Director's Cut · 14m", "EXIF →"],
        backBadge: "CAMERA LOG",
        backTag: "RAW 16-BIT",
        backTitle: "Production Specs",
        backMetrics: [["Body", "Alexa 35"], ["Lens", "50mm T2"], ["ISO", "1600"], ["LUT", "Kodak2383"]],
        backBar: 98,
        backFoot: ["ProRes 4444 XQ master", "FILM"]
      },
      {
        label: "Vinyl LP ↔ Liner Credits",
        frontBadge: "180G VINYL",
        frontTag: "SIDE A",
        frontTitle: "Solaris Echoes LP",
        frontSub: "Half-speed mastered gatefold pressing with numbered obi strip.",
        frontMetrics: [["Pressing", "#042/500"], ["RPM", "33⅓"]],
        frontFoot: ["Analog tape master", "CREDITS →"],
        backBadge: "LINER NOTES",
        backTag: "MASTERED",
        backTitle: "Studio Credits",
        backList: [["Producer", "K. Sato"], ["Mix Console", "Neve 8068"], ["Cutting", "Abbey Rd"]],
        backFoot: ["Includes lossless download", "LP"]
      },
      {
        label: "Live Stream ↔ Bitrate Stats",
        frontBadge: "LIVE · 4K60",
        frontTag: "18.4K VIEW",
        frontTitle: "Keynote Broadcast",
        frontSub: "Ultra-low-latency WebRTC edge ingest with live caption stream.",
        frontMetrics: [["Delay", "0.8s"], ["Health", "99.9%"]],
        frontFoot: ["Multi-angle enabled", "STATS →"],
        backBadge: "STREAM NERDS",
        backTag: "AV1 HW",
        backTitle: "Ingest Telemetry",
        backMetrics: [["Bitrate", "18 Mbps"], ["Drops", "0 frames"], ["Audio", "320k AAC"], ["CDN", "Edge"]],
        backBar: 99,
        backFoot: ["Sub-second glass-to-glass", "LIVE"]
      },
      {
        label: "Synth Patch ↔ Osc Matrix",
        frontBadge: "PRESET #084",
        frontTag: "POLY 8",
        frontTitle: "Glass Bell Pad",
        frontSub: "FM carrier-modulator pair swept by velocity-sensitive lowpass filter.",
        frontMetrics: [["Attack", "12ms"], ["Release", "1.8s"]],
        frontFoot: ["MIDI CC74 → Cutoff", "PATCH →"],
        backBadge: "OSC MATRIX",
        backTag: "MOD ROUTE",
        backTitle: "Signal Routing",
        backMetrics: [["Osc A", "Sine +12"], ["Osc B", "Tri −7"], ["LFO 1", "0.4 Hz"], ["Reverb", "Hall 42%"]],
        backBar: 84,
        backFoot: ["WebAudio / VST3 ready", "SYNTH"]
      },
      {
        label: "Photo Print ↔ Darkroom Log",
        frontBadge: "MEDIUM FMT",
        frontTag: "6×7 CM",
        frontTitle: "Glacier Dawn #14",
        frontSub: "Archival pigment print on Hahnemühle rag paper with hand signature.",
        frontMetrics: [["Film", "Portra 400"], ["Edition", "12 / 25"]],
        frontFoot: ["Iceland · 05:18 UTC", "EXIF →"],
        backBadge: "DARKROOM",
        backTag: "ARCHIVAL",
        backTitle: "Exposure Notes",
        backMetrics: [["Shutter", "1/125s"], ["Aperture", "f/5.6"], ["Lens", "110mm"], ["Paper", "308 gsm"]],
        backBar: 93,
        backFoot: ["Certificate of authenticity", "PRINT"]
      },
      {
        label: "Playlist ↔ Audio DNA",
        frontBadge: "CURATED MIX",
        frontTag: "32 TRACKS",
        frontTitle: "Deep Focus Flow",
        frontSub: "Ambient modular textures & downtempo rhythms tuned for coding.",
        frontMetrics: [["Length", "2h 18m"], ["Energy", "Low-Mid"]],
        frontFoot: ["Updated every Friday", "DNA →"],
        backBadge: "AUDIO DNA",
        backTag: "BALANCED",
        backTitle: "Sonic Profile",
        backMetrics: [["Tempo", "96 BPM"], ["Vocal", "4%"], ["Warmth", "88%"], ["Flow", "95%"]],
        backBar: 95,
        backFoot: ["Seamless 6s crossfade", "MIX"]
      },
      {
        label: "Event Ticket ↔ Venue Pass",
        frontBadge: "FRONT ROW",
        frontTag: "SEC A · 12",
        frontTitle: "Symphonic Synth Live",
        frontSub: "Spatial 360° concert hall experience with live modular ensemble.",
        frontMetrics: [["Doors", "19:30"], ["Gate", "North 4"]],
        frontFoot: ["Flip for entry barcode", "PASS →"],
        backBadge: "ENTRY PASS",
        backTag: "NFC READY",
        backTitle: "Verified Credential",
        backCode: `PASS: SYM-2026-0412\nSEAT: ORCH-A-12\nSTATUS: CHECK-IN OPEN`,
        backFoot: ["Add to Apple / Google Wallet", "TIX"]
      },
      {
        label: "Color Grade ↔ LUT Nodes",
        frontBadge: "COLOR LUT",
        frontTag: "65-PT CUBE",
        frontTitle: "Teal & Tungsten Film",
        frontSub: "Halation-balanced film print emulation with clean skin-tone rollout.",
        frontMetrics: [["Space", "Rec.709"], ["Grain", "35mm"]],
        frontFoot: ["DaVinci + Premiere", "NODES →"],
        backBadge: "NODE GRAPH",
        backTag: "6 NODES",
        backTitle: "Pipeline Order",
        backList: [["01. CST Input", "LogC4"], ["02. Halation", "14%"], ["03. Print Curve", "2383"]],
        backFoot: ["Zero highlight clipping", "COLOR"]
      }
    ],

    "analytics-data": [
      {
        label: "KPI Tile ↔ Cohort Drill",
        frontBadge: "NET REVENUE",
        frontTag: "+28.4% YoY",
        frontTitle: "$4.82M MRR",
        frontSub: "Expansion revenue outpaced churn 4.6× across enterprise accounts.",
        frontMetrics: [["NRR", "124%"], ["Churn", "0.6%"]],
        frontFoot: ["Q4 live warehouse sync", "COHORT →"],
        backBadge: "COHORT DRILL",
        backTag: "12 MO RET",
        backTitle: "Segment Breakdown",
        backMetrics: [["Ent", "134%"], ["Mid", "118%"], ["SMB", "104%"], ["Payback", "7.2m"]],
        backBar: 92,
        backFoot: ["Updated 60s ago · dbt", "KPI"]
      },
      {
        label: "A/B Test ↔ P-Value Proof",
        frontBadge: "EXPERIMENT",
        frontTag: "WINNER B",
        frontTitle: "Checkout 1-Click Flip",
        frontSub: "Variant B lifted paid conversion +6.8% with zero drop in AOV.",
        frontMetrics: [["Lift", "+6.8%"], ["Sample", "142k"]],
        frontFoot: ["exp_checkout_v12", "STATS →"],
        backBadge: "SIGNIFICANT",
        backTag: "p = 0.0014",
        backTitle: "Bayesian Readout",
        backMetrics: [["Power", "99.2%"], ["CI 95%", "+4.1..9.5"], ["SRM", "Pass"], ["Ship", "Ready"]],
        backBar: 99,
        backFoot: ["CUPED variance reduced", "A/B"]
      },
      {
        label: "Funnel Step ↔ Dropoff Why",
        frontBadge: "CONVERSION",
        frontTag: "42.8% PASS",
        frontTitle: "Onboarding Activation",
        frontSub: "Users who drag 1 card to canvas convert to active teams at 3.4×.",
        frontMetrics: [["Median", "92 sec"], ["Trend", "+9.1%"]],
        frontFoot: ["funnel: signup→export", "BREAKDOWN →"],
        backBadge: "STEP RATES",
        backTag: "4 STAGES",
        backTitle: "Funnel Progression",
        backList: [["1. Land → Search", "78.4%"], ["2. Flip → Inspect", "61.2%"], ["3. Export Code", "42.8%"]],
        backFoot: ["Zero mobile friction", "FUNNEL"]
      },
      {
        label: "Anomaly Alert ↔ Root Signal",
        frontBadge: "ANOMALY",
        frontTag: "+3.4σ",
        frontTitle: "API Traffic Surge",
        frontSub: "Sustained 2.8× request volume from APAC following launch blog post.",
        frontMetrics: [["RPS", "112k"], ["5xx", "0.00%"]],
        frontFoot: ["detector: prophet-v2", "DRIVERS →"],
        backBadge: "TOP DRIVERS",
        backTag: "ORGANIC",
        backTitle: "Attribution Slice",
        backList: [["catalog.json GET", "64%"], ["llms.txt Agent", "24%"], ["Gallery Assets", "12%"]],
        backFoot: ["Autoscaler absorbed load", "ALERT"]
      },
      {
        label: "Data Lineage ↔ Freshness",
        frontBadge: "WAREHOUSE",
        frontTag: "GOLD TIER",
        frontTitle: "fct_daily_active_ui",
        frontSub: "Canonical mart joining telemetry, billing & workspace adoption.",
        frontMetrics: [["Rows", "48.2M"], ["Fresh", "4m ago"]],
        frontFoot: ["owner: data-platform", "LINEAGE →"],
        backBadge: "DBT TESTS",
        backTag: "38/38 PASS",
        backTitle: "Upstream Quality",
        backMetrics: [["Nulls", "0.00%"], ["Dupes", "0"], ["SLA", "15 min"], ["Cost", "$1.80/d"]],
        backBar: 100,
        backFoot: ["Partitioned by event_date", "DATA"]
      },
      {
        label: "Forecast ↔ Confidence Band",
        frontBadge: "FORECAST",
        frontTag: "FY 2027",
        frontTitle: "ARR Trajectory",
        frontSub: "Monte Carlo projection across 10,000 pipeline velocity simulations.",
        frontMetrics: [["P50", "$68.4M"], ["P90", "$74.9M"]],
        frontFoot: ["Horizon: 4 quarters", "BANDS →"],
        backBadge: "SCENARIOS",
        backTag: "CALIBRATED",
        backTitle: "Sensitivity Matrix",
        backList: [["Base Case (P50)", "$68.4M"], ["Upside (P90)", "$74.9M"], ["Downside (P10)", "$61.2M"]],
        backFoot: ["MAPE backtest: 2.8%", "MODEL"]
      },
      {
        label: "SLO Burn ↔ Error Budget",
        frontBadge: "SLO 99.95%",
        frontTag: "HEALTHY",
        frontTitle: "Core API Availability",
        frontSub: "Rolling 30-day availability well ahead of release freeze threshold.",
        frontMetrics: [["Actual", "99.988%"], ["Budget", "76% left"]],
        frontFoot: ["window: 30d rolling", "BURN →"],
        backBadge: "BURN RATE",
        backTag: "0.24×",
        backTitle: "Window Breakdown",
        backMetrics: [["1h Burn", "0.1×"], ["6h Burn", "0.2×"], ["24h", "0.3×"], ["Downtime", "3m 12s"]],
        backBar: 94,
        backFoot: ["Auto-paging at > 6× burn", "SLO"]
      },
      {
        label: "Geo Heatmap ↔ Top Regions",
        frontBadge: "GLOBAL REACH",
        frontTag: "142 GEO",
        frontTitle: "Active Sessions Map",
        frontSub: "Real-time edge telemetry aggregated with differential privacy.",
        frontMetrics: [["Online", "24,810"], ["P50 RTT", "28ms"]],
        frontFoot: ["Zero PII stored", "REGIONS →"],
        backBadge: "TOP MARKETS",
        backTag: "LIVE",
        backTitle: "Regional Share",
        backList: [["North America", "44.2%"], ["Europe (EMEA)", "31.8%"], ["Asia-Pacific", "24.0%"]],
        backFoot: ["Edge CDN hit ratio 98%", "GEO"]
      },
      {
        label: "Feature Usage ↔ Power Users",
        frontBadge: "ADOPTION",
        frontTag: "DAU/MAU 62%",
        frontTitle: "Canvas Studio Stickiness",
        frontSub: "Teams exporting React & Web Components return 4.8 days/week.",
        frontMetrics: [["Exports", "19.4k/w"], ["NPS", "+74"]],
        frontFoot: ["cohort: pro-designers", "SPLIT →"],
        backBadge: "EXPORT MIX",
        backTag: "4 FORMATS",
        backTitle: "Format Popularity",
        backMetrics: [["HTML", "34%"], ["React", "31%"], ["Agentic", "22%"], ["WebComp", "13%"]],
        backBar: 88,
        backFoot: ["Agentic JSON +180% MoM", "USAGE"]
      },
      {
        label: "Cost FinOps ↔ Unit Margin",
        frontBadge: "FINOPS",
        frontTag: "84% MARGIN",
        frontTitle: "Compute Cost / 1k Req",
        frontSub: "Arm64 migration & prompt caching cut cloud unit cost by 41%.",
        frontMetrics: [["Unit", "$0.014"], ["Delta", "−41%"]],
        frontFoot: ["cloud: multi-region", "SPLIT →"],
        backBadge: "COST DRIVERS",
        backTag: "OPTIMIZED",
        backTitle: "Spend Allocation",
        backList: [["GPU Inference", "48%"], ["Edge Network", "22%"], ["Storage + DB", "30%"]],
        backFoot: ["Zero idle reserved waste", "FINOPS"]
      }
    ],

    "gaming-3d": [
      {
        label: "Hero Card ↔ Combat Stats",
        frontBadge: "MYTHIC · LV 80",
        frontTag: "SSR FOIL",
        frontTitle: "Valkyrie of Aether",
        frontSub: "Quantum blade dancer phasing across dimensions with crit combos.",
        frontMetrics: [["ATK", "9,420"], ["CRIT", "68%"]],
        frontFoot: ["Element: Chrono-Arc", "STATS →"],
        backBadge: "SKILL TREE",
        backTag: "MAXED",
        backTitle: "Combat Attributes",
        backMetrics: [["HP", "24.8k"], ["DEF", "4,110"], ["SPD", "142"], ["ULT", "Ready"]],
        backBar: 96,
        backFoot: ["Season 4 Ranked Reward", "HERO"]
      },
      {
        label: "Loot Crate ↔ Drop Odds",
        frontBadge: "APEX CRATE",
        frontTag: "SEALED",
        frontTitle: "Obsidian Relic Box",
        frontSub: "Guaranteed Epic+ cosmetic shader with holographic weapon charm.",
        frontMetrics: [["Tier", "Mythic"], ["Keys", "3 Owned"]],
        frontFoot: ["Flip to inspect drop table", "ODDS →"],
        backBadge: "DROP TABLE",
        backTag: "TRANSPARENT",
        backTitle: "Verified Probabilities",
        backList: [["Mythic Foil Skin", "4.5%"], ["Legendary Emote", "18.5%"], ["Epic Weapon Shader", "77.0%"]],
        backFoot: ["Pity timer active (18/20)", "LOOT"]
      },
      {
        label: "Quest Card ↔ Reward Tree",
        frontBadge: "MAIN QUEST",
        frontTag: "ACT III",
        frontTitle: "Citadel of Glass",
        frontSub: "Infiltrate the floating observatory and disable the prism core.",
        frontMetrics: [["XP", "+14,500"], ["Diff", "Master"]],
        frontFoot: ["Co-op 1–4 Players", "LOOT →"],
        backBadge: "OBJECTIVES",
        backTag: "2 / 3 DONE",
        backTitle: "Mission Checklist",
        backList: [["Breach Outer Spire", "DONE"], ["Align 3 Mirrors", "DONE"], ["Defeat Warden", "ACTIVE"]],
        backFoot: ["Unlocks Prism Glider", "QUEST"]
      },
      {
        label: "Weapon Loadout ↔ Ballistics",
        frontBadge: "EXOTIC",
        frontTag: "MODDED",
        frontTitle: "Helios Railcarbine",
        frontSub: "Magnetic linear accelerator firing hyper-velocity arc slugs.",
        frontMetrics: [["DPS", "1,840"], ["Range", "92m"]],
        frontFoot: ["3/3 Mod Slots Active", "SPECS →"],
        backBadge: "BALLISTICS",
        backTag: "TUNED",
        backTitle: "Attachment Specs",
        backMetrics: [["Optic", "Holo 2×"], ["Mag", "24 rnd"], ["Recoil", "Low"], ["Charge", "0.35s"]],
        backBar: 91,
        backFoot: ["Masterwork Catalyst +10", "GEAR"]
      },
      {
        label: "Trophy Badge ↔ Unlock Rarity",
        frontBadge: "PLATINUM",
        frontTag: "0.4% RARE",
        frontTitle: "Flawless Speedrun",
        frontSub: "Completed the entire campaign under 45 minutes with zero deaths.",
        frontMetrics: [["Time", "41:18"], ["Rank", "#128"]],
        frontFoot: ["Unlocked Dec 2026", "PROOF →"],
        backBadge: "VERIFIED RUN",
        backTag: "NO GLITCH",
        backTitle: "Split Highlights",
        backMetrics: [["Act I", "11:02"], ["Act II", "14:40"], ["Act III", "15:36"], ["Deaths", "0"]],
        backBar: 100,
        backFoot: ["Replay seed #88412", "TROPHY"]
      },
      {
        label: "Shader Ball ↔ GPU Metrics",
        frontBadge: "PBR SHADER",
        frontTag: "WEBGPU",
        frontTitle: "Iridescent Car Paint",
        frontSub: "Dual-lobe clearcoat BRDF with thin-film interference lookup.",
        frontMetrics: [["Draws", "1 Call"], ["ALU", "42 ops"]],
        frontFoot: ["120fps on Apple M-series", "PARAMS →"],
        backBadge: "UNIFORMS",
        backTag: "WGSL",
        backTitle: "Material Channels",
        backMetrics: [["Metal", "0.92"], ["Rough", "0.14"], ["Coat", "1.00"], ["IOR", "1.52"]],
        backBar: 95,
        backFoot: ["Zero texture stalls", "3D"]
      },
      {
        label: "Esports Match ↔ Map Bans",
        frontBadge: "GRAND FINAL",
        frontTag: "BO5 · LIVE",
        frontTitle: "Nova 2 — 1 Eclipse",
        frontSub: "Map 4 heads into overtime with match point on the line.",
        frontMetrics: [["Viewers", "412k"], ["Pool", "$1.0M"]],
        frontFoot: ["Map 4: Neon Docks", "VETO →"],
        backBadge: "MAP VETO",
        backTag: "SERIES",
        backTitle: "Draft Breakdown",
        backList: [["M1 · Skybridge", "NOVA 13-9"], ["M2 · Foundry", "ECL 13-11"], ["M3 · Orbit", "NOVA 13-7"]],
        backFoot: ["MVP frontrunner: Kairo", "GG"]
      },
      {
        label: "Tarot Relic ↔ Passive Buff",
        frontBadge: "ARCANA IX",
        frontTag: "CURSED",
        frontTitle: "The Mirror Prism",
        frontSub: "Doubles spell cast speed whenever your shield falls below 25%.",
        frontMetrics: [["Cost", "3 Mana"], ["Synergy", "Arcane"]],
        frontFoot: ["Deck Slot 04 / 12", "BUFF →"],
        backBadge: "EFFECT RULE",
        backTag: "PASSIVE",
        backTitle: "Synergy Triggers",
        backList: [["Cast Haste", "+100%"], ["Mana Regen", "+4 / sec"], ["Shield Penalty", "−10%"]],
        backFoot: ["Stacks with Chrono Ring", "CARD"]
      },
      {
        label: "Guild Roster ↔ Raid Ready",
        frontBadge: "GUILD · #04",
        frontTag: "48/50 ON",
        frontTitle: "Starlight Vanguard",
        frontSub: "World-top progression team clearing Mythic Sanctum every Tuesday.",
        frontMetrics: [["Clears", "12 / 12"], ["Rating", "3,480"]],
        frontFoot: ["Voice: Spatial Audio", "ROSTER →"],
        backBadge: "RAID COMP",
        backTag: "BALANCED",
        backTitle: "Role Allocation",
        backMetrics: [["Tanks", "2"], ["Healers", "4"], ["DPS", "14"], ["Ready", "20/20"]],
        backBar: 100,
        backFoot: ["Pull timer in 05:00", "RAID"]
      },
      {
        label: "Mech Frame ↔ Reactor Load",
        frontBadge: "MECH MK-VII",
        frontTag: "ONLINE",
        frontTitle: "Titan Strider 09",
        frontSub: "Bipedal reconnaissance chassis equipped with jump-jet thrusters.",
        frontMetrics: [["Armor", "94%"], ["Heat", "32%"]],
        frontFoot: ["Pilot neural link active", "CORE →"],
        backBadge: "REACTOR",
        backTag: "NOMINAL",
        backTitle: "Power Distribution",
        backMetrics: [["Output", "4.8 GW"], ["Thruster", "120 kN"], ["Shield", "8.4k"], ["Mass", "42t"]],
        backBar: 89,
        backFoot: ["Drop pod ready", "MECH"]
      }
    ],

    "mobile-os": [
      {
        label: "Weather Widget ↔ 7-Day Spark",
        frontBadge: "SAN FRANCISCO",
        frontTag: "LIVE UV 4",
        frontTitle: "68° Mostly Clear",
        frontSub: "Crisp coastal breeze with golden sunset visibility at 18:42.",
        frontMetrics: [["High", "71°"], ["Low", "56°"]],
        frontFoot: ["AQI 24 · Good", "HOURLY →"],
        backBadge: "FORECAST",
        backTag: "0% RAIN",
        backTitle: "Atmospheric Specs",
        backMetrics: [["Wind", "9 mph"], ["Humid", "58%"], ["Dew", "51°"], ["Press", "1018hPa"]],
        backBar: 82,
        backFoot: ["NOAA + Hyperlocal", "WX"]
      },
      {
        label: "Transit Pass ↔ Gate Details",
        frontBadge: "BOARDING",
        frontTag: "ZONE 1",
        frontTitle: "SFO → HND · NH 07",
        frontSub: "Boeing 787-9 Dreamliner · Seat 4A Window · Priority Lounge.",
        frontMetrics: [["Gate", "G10"], ["Board", "11:40"]],
        frontFoot: ["On-time departure", "PASS →"],
        backBadge: "FLIGHT INFO",
        backTag: "CONFIRMED",
        backTitle: "Itinerary Specs",
        backMetrics: [["Seat", "4A"], ["Bag", "2 Checked"], ["Wi-Fi", "Free"], ["Dur", "11h 15m"]],
        backBar: 100,
        backFoot: ["Live Activity pinned", "FLY"]
      },
      {
        label: "Fitness Ring ↔ HR Zones",
        frontBadge: "DAILY MOVE",
        frontTag: "94% GOAL",
        frontTitle: "10,842 Steps",
        frontSub: "5.2 km tempo run completed with negative splits on final mile.",
        frontMetrics: [["Kcal", "684"], ["Active", "52 min"]],
        frontFoot: ["Streak: 28 days 🔥", "ZONES →"],
        backBadge: "HEART RATE",
        backTag: "VO2 54",
        backTitle: "Zone Distribution",
        backList: [["Zone 2 Aerobic", "24 min"], ["Zone 3 Tempo", "19 min"], ["Zone 4 Threshold", "9 min"]],
        backFoot: ["Recovery: Optimal", "FIT"]
      },
      {
        label: "Smart Home ↔ Climate Dial",
        frontBadge: "LIVING ROOM",
        frontTag: "ECO MODE",
        frontTitle: "70°F · Balanced",
        frontSub: "Automated solar-aware HVAC schedule saving 18% peak energy.",
        frontMetrics: [["Indoor", "70°F"], ["Humid", "45%"]],
        frontFoot: ["Matter over Thread", "SCENES →"],
        backBadge: "AUTOMATION",
        backTag: "4 DEVICES",
        backTitle: "Room Telemetry",
        backList: [["Blinds", "Open 60%"], ["Air Purifier", "Quiet"], ["Power Draw", "0.4 kW"]],
        backFoot: ["HomeKit + Google Home", "IOT"]
      },
      {
        label: "Battery Health ↔ Power Map",
        frontBadge: "POWER OS",
        frontTag: "88% CHG",
        frontTitle: "19h 40m Remaining",
        frontSub: "Adaptive refresh & low-power background scheduling active.",
        frontMetrics: [["Health", "98%"], ["Cycles", "114"]],
        frontFoot: ["Optimized 80% cap ready", "APPS →"],
        backBadge: "TOP DRAIN",
        backTag: "LAST 24H",
        backTitle: "Energy Breakdown",
        backList: [["Display (120Hz)", "38%"], ["Camera + 5G", "21%"], ["Audio Stream", "14%"]],
        backFoot: ["Fast charge 0→50% in 22m", "PWR"]
      },
      {
        label: "Focus Timer ↔ Deep Session",
        frontBadge: "FOCUS MODE",
        frontTag: "DND ON",
        frontTitle: "24:15 Remaining",
        frontSub: "Silencing Slack & email badges while preserving urgent VIP calls.",
        frontMetrics: [["Block", "3 / 4"], ["Saved", "14 pings"]],
        frontFoot: ["Ambient rain audio on", "STATS →"],
        backBadge: "FLOW LOG",
        backTag: "+32% WK",
        backTitle: "Today's Deep Work",
        backMetrics: [["Focus", "3h 40m"], ["Breaks", "4× 5m"], ["Tasks", "7 Done"], ["Score", "94"]],
        backBar: 94,
        backFoot: ["Auto-resumes at 15:00", "ZEN"]
      },
      {
        label: "EV Charge ↔ Range Curve",
        frontBadge: "EV CONNECTED",
        frontTag: "184 kW",
        frontTitle: "74% · 248 mi",
        frontSub: "Preconditioned battery charging smoothly on 800V DC fast stall.",
        frontMetrics: [["ETA 80%", "4 min"], ["Rate", "$0.34/kWh"]],
        frontFoot: ["Stall 4B · Plug & Charge", "CURVE →"],
        backBadge: "BATTERY TELEM",
        backTag: "38°C OPT",
        backTitle: "Charging Session",
        backMetrics: [["Added", "41 kWh"], ["Volts", "792 V"], ["Cost", "$13.94"], ["Eff", "3.9 mi/kWh"]],
        backBar: 74,
        backFoot: ["Auto-unlocks at target", "EV"]
      },
      {
        label: "Calendar Card ↔ Join Link",
        frontBadge: "IN 8 MIN",
        frontTag: "DESIGN CRIT",
        frontTitle: "Q4 Flip System Sync",
        frontSub: "Reviewing 10 design system skins & agentic canvas export UX.",
        frontMetrics: [["Room", "Meet HD"], ["Guests", "6 Accepted"]],
        frontFoot: ["10:00 – 10:45 AM", "AGENDA →"],
        backBadge: "AGENDA",
        backTag: "3 TOPICS",
        backTitle: "Meeting Prep",
        backList: [["1. 1,000-Card Perf", "10m"], ["2. Drag & Drop Studio", "20m"], ["3. llms.txt Spec", "15m"]],
        backFoot: ["Notes doc linked", "CAL"]
      },
      {
        label: "Digital Key ↔ Access Log",
        frontBadge: "NFC + UWB",
        frontTag: "UNLOCKED",
        frontTitle: "Studio Loft Door",
        frontSub: "Ultra-wideband hands-free entry with encrypted Secure Enclave key.",
        frontMetrics: [["Mode", "Express"], ["Battery", "92%"]],
        frontFoot: ["Tap phone to lock", "LOG →"],
        backBadge: "ENTRY LOG",
        backTag: "SECURE",
        backTitle: "Recent Events",
        backList: [["09:14 · Abhinav (UWB)", "OPEN"], ["08:00 · Auto-Lock", "ARMED"], ["Guest Pass", "NONE"]],
        backFoot: ["Works on power reserve", "KEY"]
      },
      {
        label: "Offline Map ↔ Trail Elev",
        frontBadge: "TOPO 3D",
        frontTag: "OFFLINE",
        frontTitle: "Dipsea Ridge Loop",
        frontSub: "11.4 km coastal redwood singletrack with panoramic Pacific views.",
        frontMetrics: [["Gain", "+640m"], ["Grade", "Mod"]],
        frontFoot: ["GPX cached locally", "ELEV →"],
        backBadge: "WAYPOINTS",
        backTag: "4 PEAKS",
        backTitle: "Trail Profile",
        backMetrics: [["Start", "45m"], ["Summit", "420m"], ["Water", "Km 6.2"], ["ETA", "2h 15m"]],
        backBar: 86,
        backFoot: ["Satellite SOS standby", "MAP"]
      }
    ],

    "editorial-brand": [
      {
        label: "Magazine Issue ↔ Colophon",
        frontBadge: "ISSUE 42",
        frontTag: "WINTER",
        frontTitle: "The Spatial Web",
        frontSub: "Essays on tactile interfaces, depth, motion craft & human-AI tools.",
        frontMetrics: [["Pages", "196 pp"], ["Print", "Offset"]],
        frontFoot: ["Flip for colophon", "INDEX →"],
        backBadge: "COLOPHON",
        backTag: "PRINT SPEC",
        backTitle: "Featured Essays",
        backList: [["014 · 3D Perspective", "A. Jha"], ["068 · Liquid Glass", "M. Lin"], ["122 · Agentic UI", "S. Rao"]],
        backFoot: ["Set in Jakarta & Serif", "MAG"]
      },
      {
        label: "Brand Swatch ↔ Type Scale",
        frontBadge: "BRAND KIT",
        frontTag: "SYSTEM v3",
        frontTitle: "Indigo & Cyan Axis",
        frontSub: "Primary chromatic identity engineered for luminous dark surfaces.",
        frontMetrics: [["Primary", "#6366F1"], ["Accent", "#06B6D4"]],
        frontFoot: ["WCAG AA/AAA verified", "TYPE →"],
        backBadge: "TYPOGRAPHY",
        backTag: "MODULAR",
        backTitle: "Display Hierarchy",
        backMetrics: [["H1", "44px/800"], ["H2", "24px/700"], ["Body", "15px/400"], ["Mono", "13px/600"]],
        backBar: 100,
        backFoot: ["Figma + CSS synchronized", "BRAND"]
      },
      {
        label: "Case Study ↔ Measurable ROI",
        frontBadge: "CASE STUDY",
        frontTag: "DESIGN SYS",
        frontTitle: "Rebuilding Checkout",
        frontSub: "Unified 14 fragmented flows into one accessible 3D card language.",
        frontMetrics: [["Ship", "8 Weeks"], ["Teams", "6 Squads"]],
        frontFoot: ["Read impact summary", "RESULTS →"],
        backBadge: "IMPACT",
        backTag: "VERIFIED",
        backTitle: "Business Outcomes",
        backMetrics: [["Conv", "+14.2%"], ["CSS", "−62%"], ["A11y", "100/100"], ["NPS", "+29"]],
        backBar: 96,
        backFoot: ["Featured in Design Weekly", "CASE"]
      },
      {
        label: "Exhibition ↔ Curatorial Note",
        frontBadge: "GALLERY 04",
        frontTag: "NOW OPEN",
        frontTitle: "Kinetic Surfaces",
        frontSub: "Exploring light, paper folds & architectural geometry in digital form.",
        frontMetrics: [["Works", "36 Pieces"], ["Wing", "East"]],
        frontFoot: ["Audio guide #404", "NOTE →"],
        backBadge: "CURATORIAL",
        backTag: "2026",
        backTitle: "Exhibition Details",
        backList: [["Medium", "CSS + WebGL"], ["Curator", "Studio Lab"], ["Admission", "Open Web"]],
        backFoot: ["Catalog ISBN 978-0-99", "ART"]
      },
      {
        label: "Author Bio ↔ Selected Works",
        frontBadge: "AUTHOR",
        frontTag: "ARCHITECT",
        frontTitle: "Abhinav Jha",
        frontSub: "Building expressive developer tools, interactive UI studios & AI systems.",
        frontMetrics: [["Repos", "Open Src"], ["Focus", "UI/AI"]],
        frontFoot: ["github.com/aBITnav", "WORKS →"],
        backBadge: "PORTFOLIO",
        backTag: "LIVE",
        backTitle: "Featured Projects",
        backList: [["Flip Studio 1,000+", "3D UI"], ["Agentic Canvas", "STUDIO"], ["Zero-Dep Web", "OSS"]],
        backFoot: ["MIT Licensed Craft", "BIO"]
      },
      {
        label: "Quote Card ↔ Source Context",
        frontBadge: "DESIGN AXIOM",
        frontTag: "NO. 07",
        frontTitle: "“Motion is Meaning.”",
        frontSub: "Great 3D flips never distract—they clarify spatial cause and effect.",
        frontMetrics: [["Axis", "Intentional"], ["Ease", "Natural"]],
        frontFoot: ["Flip for principle note", "CONTEXT →"],
        backBadge: "PRINCIPLE",
        backTag: "CRAFT",
        backTitle: "Application Guide",
        backList: [["Respect Reduced Motion", "ALWAYS"], ["Keep Backface Clean", "ALWAYS"], ["60fps Compositor", "ALWAYS"]],
        backFoot: ["Flip Studio Manifesto", "QUOTE"]
      },
      {
        label: "Press Kit ↔ Media Assets",
        frontBadge: "PRESS KIT",
        frontTag: "2026 MEDIA",
        frontTitle: "Brand Assets & Logos",
        frontSub: "Vector wordmarks, dark/light lockups & high-res product captures.",
        frontMetrics: [["Format", "SVG/PNG"], ["License", "Press"]],
        frontFoot: ["Instant zip download", "SPECS →"],
        backBadge: "CLEARSPACE",
        backTag: "GUIDELINES",
        backTitle: "Usage Rules",
        backMetrics: [["Min Size", "24px"], ["Padding", "1.5×"], ["Dark BG", "#070B14"], ["Light BG", "#F3F6FC"]],
        backBar: 100,
        backFoot: ["press@flipstudio.dev", "PRESS"]
      },
      {
        label: "Book Jacket ↔ Reader Praise",
        frontBadge: "HARDCOVER",
        frontTag: "2ND ED",
        frontTitle: "CSS 3D Architecture",
        frontSub: "A practical field manual for perspective matrices, hinges & micro-UI.",
        frontMetrics: [["Chapters", "12"], ["Demos", "1,000+"]],
        frontFoot: ["Zero framework lock-in", "REVIEWS →"],
        backBadge: "PRAISE",
        backTag: "4.9 ★",
        backTitle: "Editorial Reviews",
        backList: [["“Pure craft.”", "Staff UI"], ["“Instant copy-paste.”", "Frontend"], ["“Agent-ready!”", "AI Eng"]],
        backFoot: ["Includes live GitHub repo", "BOOK"]
      },
      {
        label: "Event Invite ↔ RSVP Card",
        frontBadge: "INVITATION",
        frontTag: "SF · OCT 18",
        frontTitle: "Design Systems Night",
        frontSub: "Lightning talks on Agentic UI, CSS 3D transforms & tactile web craft.",
        frontMetrics: [["Seats", "120 Cap"], ["Time", "18:30"]],
        frontFoot: ["Rooftop Glass Pavilion", "RSVP →"],
        backBadge: "SCHEDULE",
        backTag: "OPEN RSVP",
        backTitle: "Evening Lineup",
        backList: [["18:30 · Doors & Vinyl", "LOUNGE"], ["19:15 · Live 3D Demos", "STAGE"], ["20:30 · Open Studio", "MIXER"]],
        backFoot: ["Bring a laptop or phone", "EVENT"]
      },
      {
        label: "Changelog ↔ Release Notes",
        frontBadge: "RELEASE v2.0",
        frontTag: "MAJOR",
        frontTitle: "1,000+ Flip Studio",
        frontSub: "10 design skins, Drag & Drop Canvas, multi-format export & llms.txt.",
        frontMetrics: [["Cards", "1,000"], ["Deps", "0 KB"]],
        frontFoot: ["Live on GitHub Pages", "NOTES →"],
        backBadge: "WHAT'S NEW",
        backTag: "SHIPPED",
        backTitle: "Headline Upgrades",
        backList: [["10 Design System Skins", "NEW"], ["Drag & Drop Canvas", "NEW"], ["llms.txt + catalog.json", "NEW"]],
        backFoot: ["100% backward compatible", "V2.0"]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Render Front & Back HTML for any Blueprint
     ------------------------------------------------------------------------ */
  function renderBlueprintFaces(bp, skin, archetype, itemNum) {
    const frontMetricsHtml = (bp.frontMetrics || [])
      .map(([k, v]) => `<div class="f-kv"><span>${k}</span><strong>${v}</strong></div>`)
      .join("");

    const front = `
      <div class="f-top"><span class="f-badge">${bp.frontBadge}</span><span class="f-tag">${bp.frontTag}</span></div>
      <div class="f-stack"><h3 class="f-title">${bp.frontTitle}</h3><p class="f-sub">${bp.frontSub}</p></div>
      <div class="f-grid2">${frontMetricsHtml}</div>
      <div class="f-foot"><span>${bp.frontFoot[0]}</span><span>${bp.frontFoot[1]}</span></div>`;

    let backMiddle = "";
    if (bp.backCode) {
      backMiddle = `<div class="f-code">${bp.backCode}</div>`;
    } else if (bp.backList) {
      const items = bp.backList
        .map(([k, v]) => `<div class="f-list-item"><span>${k}</span><strong>${v}</strong></div>`)
        .join("");
      backMiddle = `<div class="f-list">${items}</div>`;
    } else if (bp.backMetrics) {
      const kvs = bp.backMetrics
        .map(([k, v]) => `<div class="f-kv"><span>${k}</span><strong>${v}</strong></div>`)
        .join("");
      const bar =
        typeof bp.backBar === "number"
          ? `<div class="f-bar"><span class="f-bar-fill" style="width:${bp.backBar}%"></span></div>`
          : "";
      backMiddle = `<div class="f-grid2">${kvs}</div>${bar}`;
    }

    const back = `
      <div class="f-top"><span class="f-badge">${bp.backBadge}</span><span class="f-tag">${bp.backTag}</span></div>
      <div class="f-stack"><h3 class="f-title">${bp.backTitle}</h3></div>
      ${backMiddle}
      <div class="f-foot"><span>#${itemNum} · ${skin.short}</span><span>${bp.backFoot[1]}</span></div>`;

    return { front, back };
  }

  /* ------------------------------------------------------------------------
     Build 1,000 Unique Flip Components Deterministically
     100 handcrafted base archetypes × 10 design skins mapped cleanly across
     10 real-world use cases (100 per category, 100 per skin, 100 per useCase).
     ------------------------------------------------------------------------ */
  function buildCatalog() {
    const baseCards = root.FLIP_CARDS || [];
    const categories = root.FLIP_CATEGORIES || [];
    const catIndexMap = new Map();
    categories
      .filter((c) => c.id !== "all")
      .forEach((c, idx) => catIndexMap.set(c.id, idx));

    const catalog = [];
    let seq = 0;

    // Outer loop: pass 0..9 ensures Page 1 (#0001..#0036) showcases 36 distinct
    // 3D archetypes, all 10 skins, and all 10 use cases (starting with AI & Agentic)!
    for (let pass = 0; pass < FLIP_SKINS.length; pass++) {
      for (let archIdx = 0; archIdx < baseCards.length; archIdx++) {
        seq += 1;
        const arch = baseCards[archIdx];
        const catIdx = catIndexMap.has(arch.category) ? catIndexMap.get(arch.category) : Math.floor(archIdx / 10);
        const skinIdx = (archIdx + pass) % FLIP_SKINS.length;
        const useCaseIdx = (catIdx + skinIdx) % REAL_USE_CASES.length;

        const skin = FLIP_SKINS[skinIdx];
        const useCase = REAL_USE_CASES[useCaseIdx];
        const blueprints = DOMAIN_BLUEPRINTS[useCase.id] || DOMAIN_BLUEPRINTS["ai-agentic"];
        const bpIdx = (archIdx + pass) % blueprints.length;
        const bp = blueprints[bpIdx];

        const num = String(seq).padStart(4, "0");
        const id = `fl-${num}`;

        // Preserve original handcrafted base archetype SVGs when archetype's native domain matches
        // on pass 0 (never overriding AI & Agentic so all 100 AI cards stay 100% authentic AI UI!)
        const useNativeContent =
          pass === 0 &&
          useCase.id !== "ai-agentic" &&
          NATIVE_CATEGORY_TO_USECASE[arch.category] === useCase.id;

        const name = useNativeContent
          ? `${arch.name} — ${skin.name}`
          : `${bp.label} · ${arch.name} [${skin.short}]`;

        const tagSet = new Set([
          ...(arch.tags || []),
          skin.id,
          skin.short.toLowerCase(),
          useCase.id,
          ...useCase.name.toLowerCase().split(/[\s&]+/).filter(Boolean),
          ...bp.label.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2)
        ]);

        catalog.push({
          id,
          num,
          name,
          archetype: arch.id,
          archetypeName: arch.name,
          category: arch.category,
          skin: skin.id,
          skinClass: skin.className,
          skinName: skin.name,
          useCase: useCase.id,
          useCaseName: useCase.name,
          blueprintLabel: bp.label,
          kinetic: arch.kinetic,
          timing: arch.timing,
          useNativeContent,
          bpIdx,
          tags: Array.from(tagSet).slice(0, 12)
        });
      }
    }

    return catalog;
  }

  /* ------------------------------------------------------------------------
     Lazy Face HTML Renderer (zero upfront HTML string memory bloat for 1,000 items!)
     ------------------------------------------------------------------------ */
  const baseCardMap = new Map((root.FLIP_CARDS || []).map((c) => [c.id, c]));
  const skinMap = new Map(FLIP_SKINS.map((s) => [s.id, s]));

  function renderFlipItemFaces(item, customOverrides) {
    const arch = baseCardMap.get(item.archetype);
    const skin = skinMap.get(item.skin) || FLIP_SKINS[0];

    let front;
    let back;

    if (item.useNativeContent && arch) {
      front = arch.front;
      back = arch.back;
    } else {
      const list = DOMAIN_BLUEPRINTS[item.useCase] || DOMAIN_BLUEPRINTS["ai-agentic"];
      const bp = list[item.bpIdx % list.length];
      const rendered = renderBlueprintFaces(bp, skin, arch, item.num);
      front = rendered.front;
      back = rendered.back;
    }

    if (customOverrides) {
      if (customOverrides.frontTitle && customOverrides.frontTitle.trim()) {
        const safeFront = escapeHtml(customOverrides.frontTitle.trim());
        front = front.replace(/(<h3 class="f-(?:title|lg)">)([\s\S]*?)(<\/h3>)/, `$1${safeFront}$3`);
      }
      if (customOverrides.backTitle && customOverrides.backTitle.trim()) {
        const safeBack = escapeHtml(customOverrides.backTitle.trim());
        if (/(<h3 class="f-(?:title|lg)">)([\s\S]*?)(<\/h3>)/.test(back)) {
          back = back.replace(/(<h3 class="f-(?:title|lg)">)([\s\S]*?)(<\/h3>)/, `$1${safeBack}$3`);
        } else {
          back = back.replace(/(<div class="f-top">[\s\S]*?<\/div>)/, `$1<div class="f-stack"><h3 class="f-title">${safeBack}</h3></div>`);
        }
      }
    }

    return { front, back };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const FLIP_CATALOG = buildCatalog();

  root.FLIP_SKINS = FLIP_SKINS;
  root.FLIP_USE_CASES = FLIP_USE_CASES;
  root.FLIP_CATALOG = FLIP_CATALOG;
  root.renderFlipItemFaces = renderFlipItemFaces;
})(typeof window !== "undefined" ? window : globalThis);
