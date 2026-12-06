---
title: Agentic QA
order: 1
status: VERIFIED
source: Public Learn repository README; owner LinkedIn Projects text; CV v4 (enterprise edition counts)
tagline: A team of AI agents that tests a product the way a Quality Engineering team does, and judges what it sees against business rules.
summary: Agentic QA is a framework for Quality Engineering with AI agents. Cases are written once in plain English; specialised agents plan the run, test in real browsers, check every observation against a business-rule oracle and give a release recommendation that a person decides on.
executiveProblem: Classic UI automation checks only what someone coded into an assertion. It breaks when a locator changes and lets through any defect nobody asked about, while release decisions depend on it.
strategicRelevance: As AI accelerates code generation, verification has to scale with it. Agentic QA lets a QE organization scale verification with agents while keeping evidence and the release decision with people.
businessValue:
  - Coverage of behaviour nobody scripted, judged against business rules
  - Less maintenance of brittle locator-based scripts
  - Evidence behind every verdict, so a release decision can be defended
  - A recommendation (GO, GO-WITH-RISKS, NO-GO) that leadership can act on
users: [Heads of Quality Engineering, QA leads and managers, Engineering leaders]
operatingModel: Test intent is written once in plain English. Agents plan isolated browser lanes, execute, and pass every observation to an oracle of business rules. Ambiguous failures go to a person. A human owns the release decision.
architecture:
  - { title: "Planner", text: 'Splits a run into isolated lanes.' }
  - { title: "Executors", text: 'Test in real browsers through Playwright MCP.' }
  - { title: "Business-logic oracle", text: 'Judges each observation against the product rules.' }
  - { title: "Reporter", text: 'Findings with evidence, plus anything seen outside the asked steps.' }
governance:
  - Verdicts without evidence are reported as ambiguous, not passed
  - Budgets per command and a stop control (Enterprise edition)
  - The agents recommend; a person decides
capabilities:
  - Plain-English cases, independent of one tool
  - Real-browser execution via Playwright MCP
  - Business-rule oracle
  - Findings outside the scripted steps
  - Enterprise plugins for ticket testing, bug fixing and support triage
evidence:
  - { value: '16', label: 'AI agents in the Enterprise edition', source: 'CV v4' }
  - { value: '288', label: 'automated tests of the framework itself', source: 'CV v4' }
  - { value: '4', label: 'agents in the open Learn edition', source: 'Public repository' }
maturity: Learn edition public and runnable; Enterprise edition built and tested, private, shown on request.
applications: [Banking and FinTech products, B2B commerce platforms, Any web product with business rules]
publicEdition: { text: 'Learn edition: 4 agents, 5 commands, 6 suites and 40 cases, for learning and evaluation.', url: 'https://github.com/OlgaManuilova-coder/agentic-qa-lean' }
proprietary: Enterprise edition with plugins, tracker integration, human decisions by button, budgets, agent evaluation and an audit evidence package. Private.
enquiry: A live demonstration of the Enterprise edition, on request.
related: [agentic-sdlc, assured-autonomy]
---
