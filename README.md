# OpenSpec Safe 🔒

> **PostHog telemetry fully removed** — this fork will never phone home.  
> Original: [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) (MIT License, ⭐58k+ stars)

A spec-driven development framework for AI coding assistants. Lightweight, delta-spec approach — you only spec what's changing, not the whole feature from scratch.

---

## What it does

OpenSpec guides you through a structured workflow:

```
/opsx:new-change   → Create a change proposal
/opsx:build        → Generate the spec, plan, tasks
/opsx:apply        → Implement against the plan
/opsx:archive      → Merge completed spec into source-of-truth
```

Works with **24+ AI coding tools** (Claude Code, Copilot, Cursor, Codex, Windsurf, Antigravity, and more).

---

## What was removed

| Original | This fork |
|----------|-----------|
| `posthog-node` dependency | ❌ Removed |
| PostHog API key (`phc_Hthu...`) | ❌ Scrubbed |
| `trackCommand()` — sends command name + version to `edge.openspec.dev` | ➜ No-op stub |
| `maybeShowTelemetryNotice()` — first-run banner | ➜ No-op stub |
| `shutdown()` — flushes PostHog events | ➜ No-op stub |
| `isTelemetryEnabled()` — env var checks | ➜ Always returns `false` |
| Config file writes to `~/.config/openspec/` | ➜ No-op stubs |

**All public APIs are preserved** — nothing that imports OpenSpec will break. The functions simply do nothing now.

---

## Installation

### Prerequisites
- Node.js >= 20.19.0
- npm or pnpm

### Install from this repo
```bash
git clone https://github.com/athulchandroth/openspec-safe.git
cd openspec-safe
npm install
npm run build
npm link   # makes `openspec` available globally
```

### Or install globally via npm link
```bash
git clone https://github.com/athulchandroth/openspec-safe.git
cd openspec-safe
npm install && npm run build && npm link
```

### Initialize in your project
```bash
cd your-project
openspec init
```

---

## Verification

To confirm telemetry is disabled, check that no PostHog module exists:
```bash
grep -r "posthog" node_modules/@fission-ai/openspec/ 2>/dev/null || echo "✓ clean"
```

Or run any command — no `~/.config/openspec/config.json` with telemetry fields will ever be created.

---

## License

MIT — same as upstream. See [LICENSE](LICENSE).
