# Why this repo exists

**`zava-app-template` is the Zava golden path for new services.** It is not a demo app —
it is the *paved road*. A developer (or an agent) provisions a new repo from this template
and gets, on the first commit, everything the platform requires:

| You get | How | Governance plane |
|---|---|---|
| A working app deployed to Azure | `azure.yaml` + `infra/` (azd → Azure Container Apps) | — |
| Deploy pipeline with **no secrets** | `.github/workflows/deploy.yml` → GitHub OIDC → Azure federated identity | **GitHub Enterprise** (runtime) |
| Supply-chain enforcement on day one | `apm.yml` pins `zava-agent-config`; `ci.yml` runs the required `apm-audit` gate | **APM** (supply chain) |

## The deal
- **You don't hand-roll infra or CI.** The golden path owns them. You write the app.
- **You can't bypass the floor.** The `apm-audit` check is a required status; OIDC means no
  long-lived cloud credentials ever live in the repo.
- **The platform can evolve the road under you.** Bicep, pipeline, and APM pins are versioned
  centrally; repos inherit improvements without re-templating.

## What's NOT here yet (deliberately — Phase 1/2)
- ADE-governed environments (Dev Center catalog) — Phase 2; today azd provisions directly.
- A conversational "ask → proposal → provisioned" Copilot skill front door — Phase 1.

Provisioned by the Zava golden path · `DevExpGbb/zava-agent-config`.
