---
title: Agentic SDLC
order: 2
status: VERIFIED
source: Owner LinkedIn Projects text of 4 Dec 2026; public Learn repository; CV v4
tagline: Software delivery by AI agents, with people in charge of every decision that matters.
summary: Agentic SDLC is a framework for software delivery by AI agents. Each change goes through seven stages (Discover, Design, Build, Review, Verify, Release, Operate); every stage has its own agent and a quality gate checked by code, not by opinion.
executiveProblem: Agents can now write and ship code quickly. Without enforced gates, separated roles and evidence, nobody can show who allowed a change, on what basis, and whether it was verified independently.
strategicRelevance: Boards, auditors and regulators will ask the same questions of AI-delivered software as of human-delivered software. Agentic SDLC answers them by construction.
businessValue:
  - Faster delivery with agents, without giving up control
  - Human approval where the risk of a change requires it
  - An audit-ready evidence package for every change
users: [CTOs and VPs of Engineering, Engineering Directors, Technology transformation leaders]
operatingModel: Each stage agent produces an artefact; code checks the gate; humans approve design and release by the risk tier of the change, recomputed from the real code changes before release; review and security review run in a fresh context.
architecture:
  - { title: "Seven stages", text: 'Discover, Design, Build, Review, Verify, Release, Operate.' }
  - { title: "Gates in code", text: 'Each stage ends in a gate checked by a script, not an opinion.' }
  - { title: "Control plane", text: 'Policy sealed by a human and verified on every run.' }
  - { title: "Evidence pack", text: 'Requirements, design, diff, reviews, tests and decisions per change.' }
governance:
  - Identity is not authority. Authority is not enforcement. Enforcement is not evidence.
  - Agents cannot write approvals; tests cannot be weakened
  - Risk tiers recomputed before release
capabilities:
  - Ten specialised agents and seven code-checked gates
  - Risk-tiered human approvals
  - Independent and security review
  - Sealed control plane
  - Trust metrics and governance audit
evidence:
  - { value: '7', label: 'code-checked quality gates', source: 'Public repository; CV v4' }
  - { value: '451', label: 'automated tests (Enterprise edition)', source: 'CV v4' }
  - { value: '6', label: 'working scenarios in the open Learn edition', source: 'Public repository' }
maturity: Learn edition public and runnable; Enterprise edition built and tested, private.
applications: [Regulated software delivery, Banking and FinTech engineering, Any organization adopting coding agents]
publicEdition: { text: 'Learn edition: 8 agents, 5 commands and six scenarios run as tests.', url: 'https://github.com/OlgaManuilova-coder/agentic-sdlc-lean' }
proprietary: Enterprise edition with agent identities, approval expiry, trust metrics, audit evidence packs and a governance auditor. Private.
enquiry: A live demonstration, on request.
video: sdlc-learn
related: [agentic-qa, assured-autonomy]
---
