---
organization: Virto Commerce
orgNote: Global B2B eCommerce platform provider (composable, API-first, headless commerce)
industry: Enterprise B2B commerce software
role: Head of Agentic QA Transformation
start: '2026-04'
end: '2026-10'
location: Remote
engagement: Six-month contract
stage: executive
caseStudy: true
status: VERIFIED
source: CV v4, Virto Commerce (description and all bullets)
summary: A six-month Agentic QA transformation, building an ecosystem of specialized AI agents for test design, execution, defect investigation and verification, with release decisions kept with human owners.
context: Virto Commerce builds a composable, API-first B2B commerce platform used by enterprise clients. Its product spans REST and GraphQL APIs and runs on PostgreSQL, SQL Server and MySQL, which multiplies the regression surface.
mandate: Transform QA into an agentic operating model within six months, without loosening release control.
scale:
  - 25 specialized AI agents, 69 reusable skills, 24 slash commands, 15 automation hooks (this engagement only)
  - 158 test suites and 5,379 test cases
  - Regression on three database engines
complexity:
  - REST, GraphQL and E2E testing of a modular commerce platform
  - Legacy suites in Python/pytest and Katalon
responsibilities:
  - Agentic QA operating model and agent roles
  - Independent verification and risk-based quality gates
  - Regression strategy and legacy suite migration
  - Ethical and security controls for AI agents
initiatives:
  - { title: "Specialized agent roles", text: 'QA planner, automation expert and independent reviewer agents, with reusable skills for test strategy, REST, GraphQL and E2E authoring, PR and test-code review, coverage reporting and legacy migration (Claude Code, MCP).' }
  - { title: "Independent verification", text: 'Independent reviewer agents and risk-based quality gates caught defects before merge and escalated release decisions to human owners.' }
  - { title: "Regression migration", text: 'Agent-assisted migration from Python/pytest and Katalon to Playwright/TypeScript, nearly doubling coverage from 197 to 380+ tests, with CI runs across PostgreSQL, SQL Server and MySQL.' }
  - { title: "Risk-based selection", text: 'Agent-driven, risk-based test selection across 158 suites and 5,379 test cases.' }
  - { title: "QA-delivered fixes", text: 'QA engineers delivered fixes through agentic workflows, reducing developer involvement in defect resolution.' }
operatingModel: Agents plan, execute and verify; an independent reviewer agent checks work it did not produce; risk-based gates decide what blocks a merge; a human owner takes every release decision, backed by a decision-trace evidence base.
domains: [B2B commerce, REST and GraphQL APIs, E2E testing, Defect investigation, Release decisions]
technology: [Claude Code, MCP, Playwright, TypeScript, PostgreSQL, SQL Server, MySQL]
governance:
  - Authorization boundaries and policy-constrained execution for agents
  - Sensitive-data protection
  - Human approval for release decisions
  - Decision traceability backed by a 1,000+ entry evidence base
frameworks: [agentic-qa]
gaps:
  - { need: "Scope of zero production defects", evidence: "CV v4", missing: "Period, modules, measurement", owner: "Confirm or remove" }
  - { need: "Basis of up to 5× regression and ~5× developer time", evidence: "CV v4", missing: "Baselines", owner: "Confirm" }
  - { need: "Original delivery challenges", evidence: "Not in CV v4", missing: "Starting situation in the owner's words", owner: "Describe" }
  - { need: "Ticket verification and independent verification of AI-generated code as part of the case", evidence: "Named in brief v2.0 §10; not in CV v4", missing: "Whether and how they were in scope", owner: "Confirm or leave out" }
  - { need: "Client adoption of the toolkit", evidence: "CV v4: adopted by Virto clients for self-service issue resolution", missing: "Consent to mention clients", owner: "Confirm" }
  - { need: "Permission to name the client and its customers", evidence: "CV v4 names Virto Commerce", missing: "Client consent for a website case", owner: "Confirm" }
---
This was a time-boxed engagement with one question behind it: can a QA organization adopt AI agents at the core of its
work without losing control of what ships?

**An agent ecosystem with roles, not a chatbot.** Agents were given distinct roles (planner, automation expert,
independent reviewer) and a library of reusable skills, commands and hooks, connected to the team's tools through MCP.
These counts belong to this engagement; they are separate from the author's own frameworks.

**Verification that the author does not mark.** An independent reviewer agent examined work it had not produced, and
risk-based quality gates decided what could merge. Release decisions were escalated to human owners and every decision
left a trace in an evidence base of more than a thousand entries.

**Regression rebuilt.** Legacy suites were migrated with agent assistance to Playwright and TypeScript, nearly doubling
automated coverage, and risk-based test selection made regression faster across thousands of test cases.

**Guardrails.** Authorization boundaries, policy-constrained execution, protection of sensitive data and human approval
for release decisions were defined as controls for the agents.
