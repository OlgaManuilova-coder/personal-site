---
title: Agentic QA
order: 1
status: APPROVED
tagline: A team of AI agents that tests a product the way a Quality Engineering team does, and judges what it sees against business rules.
summary: Agentic QA is my framework for Quality Engineering transformation with AI agents. Cases are written once in plain English; specialised agents plan the run, test in real browsers, check every observation against a business-rule oracle and give a release recommendation that a person decides on.
problem: Classic UI automation checks only what someone coded into an assertion. A changed locator breaks the script, and a defect nobody asked about passes unseen.
audience: [Heads of Quality Engineering, QA leads and managers, Engineering leaders]
publication: Learn edition public on GitHub · Enterprise edition private, demo on request
principles:
  - A test case is intent in plain English, not code tied to one tool.
  - Every verdict carries evidence; a failure without evidence goes to a person as ambiguous.
  - The agents recommend GO, GO-WITH-RISKS or NO-GO; a person makes the release decision.
capabilities:
  - Planning a run into isolated browser lanes
  - Testing in real browsers through Playwright MCP
  - A business-logic oracle that judges every observation
  - Findings outside the asked steps reported for a human
  - In the Enterprise edition, plugins for ticket testing, bug fixing and customer-support triage, budgets per command and a stop control
facts:
  - { value: '16', label: 'AI agents in the Enterprise edition' }
  - { value: '288', label: 'automated checks of the framework itself' }
  - { value: '4', label: 'agents in the open Learn edition' }
editions:
  - { name: Learn, access: Public, description: 'An open reference implementation for learning and evaluation: 4 agents, 5 commands, 6 suites and 40 cases.', url: 'https://github.com/OlgaManuilova-coder/agentic-qa-lean' }
  - { name: Enterprise, access: Private, description: 'The governed edition for teams: plugins, trackers, human decisions by button, budgets, agent evaluation and an audit evidence package.' }
related: [agentic-sdlc, assured-autonomy]
source: Public Learn repository README; owner LinkedIn Projects; framework overview of 2 Dec 2026
---
