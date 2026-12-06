---
title: Agentic SDLC
order: 2
status: APPROVED
tagline: Software delivery by AI agents, with people in charge of every decision that matters.
summary: Agentic SDLC is a framework I designed and built for software delivery by AI agents. Each change goes through seven stages, Discover, Design, Build, Review, Verify, Release and Operate, and every stage has its own agent and a quality gate checked by code, not by opinion.
problem: Agents can now write and ship code quickly. Without enforced gates, separated roles and evidence, nobody can show who allowed a change, on what basis, and whether it was verified independently.
audience: [CTOs and VPs of Engineering, Engineering Directors, Technology transformation leaders]
publication: Learn edition public on GitHub · Enterprise edition private, demo on request
principles:
  - Identity is not authority. Authority is not enforcement. Enforcement is not evidence.
  - Gates are checked by code; humans approve design and release by the risk tier of the change.
  - Review runs in a fresh context; tests cannot be weakened; agents cannot write approvals.
capabilities:
  - Seven stages, each with its own agent and a code-checked gate
  - Risk tiers, recomputed from the real code changes before release
  - Independent review and, for high-risk changes, a security review
  - Controls sealed by a human and verified on every pipeline run
  - An audit-ready evidence package for every change
facts:
  - { value: '10', label: 'specialised AI agents' }
  - { value: '7', label: 'code-checked quality gates' }
  - { value: '450+', label: 'automated tests' }
editions:
  - { name: Learn, access: Public, description: 'An open reference implementation: 8 agents, 5 commands and six working scenarios run as tests.', url: 'https://github.com/OlgaManuilova-coder/agentic-sdlc-lean' }
  - { name: Enterprise, access: Private, description: 'Risk-tiered autonomy, agent identities, approval expiry, trust metrics, audit evidence packs and a governance auditor.' }
video: sdlc-learn
related: [agentic-qa, assured-autonomy]
source: Owner LinkedIn Projects text of 4 Dec 2026; public Learn repository
---
