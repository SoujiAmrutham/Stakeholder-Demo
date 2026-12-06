# Productization plan — SupportFlow AI

**Planning status:** proposed; not an approved commitment. The source brief provided no customer evidence, capacity, launch date, or real product requirements. Scope, targets, and thresholds below are hypotheses to validate with stakeholders.

## 1. Product and target users

**Product goal:** help trained customer-support agents draft accurate, policy-grounded responses to routine cases while preserving human judgment and accountability.

**Initial target users:** a small, opt-in cohort of internal support agents and their team lead. Start with one queue, one language, and low-risk informational requests. The support lead owns quality review; customers are beneficiaries, not pilot operators.

**Do not include in the first pilot:** autonomous sending; refunds or payment actions; account recovery or identity decisions; legal, safety, medical, or other sensitive cases; high-impact eligibility decisions; unsupported languages; cases without a verified source. Route these to existing human processes.

## 2. Staged launch scope

| Stage | Scope | Exit decision |
|---|---|---|
| 0 — Discovery | Observe current workflows; interview agents/leads; inventory policies, data, systems, and baseline measures. No live AI. | Confirm user problem, eligible case types, data boundaries, owners, and measurable baseline. Stop if no validated problem or safe data path. |
| 1 — Offline evaluation | Approved test set; retrieval and response evaluation; adversarial and privacy checks. No customer-facing output. | Meet pre-agreed quality/safety gates and complete security/privacy review. |
| 2 — Internal shadow | Model suggestions visible only to a small trained internal cohort; no sending; compare against current process. | Stable quality, operational monitoring, agent comprehension, and no unresolved critical incident. |
| 3 — Gated assisted pilot | Limited eligible queue; agent must inspect source, edit as needed, and explicitly approve. Gradual traffic ramp with rollback. | Sponsor review of outcomes, guardrails, adoption, support load, and pilot exit criteria. |
| 4 — Broader release | Expand only after pilot evidence and service readiness; retain human approval and ongoing monitoring. | Separate launch decision; no automatic progression. |

## 3. Release criteria (proposed gates)

Set numeric thresholds with stakeholders after baseline and offline evaluation; do not substitute demo metrics.

- **Quality:** a representative, versioned test set covers common intents, edge cases, languages, and policy changes. Track factual correctness, completeness, groundedness, citation validity, tone, and agent edit distance. A support lead adjudicates disagreements.
- **Safety:** critical unsupported or policy-violating claims, leakage of secrets, and disallowed action guidance are zero-tolerance release blockers in the test set. High-risk cases route to existing human workflows.
- **Human control:** no response is sent without explicit agent approval. The agent can edit, discard, and escalate. Clear AI disclosure and source visibility are present.
- **Data protection:** approved data inventory, purpose limitation, access controls, retention/deletion rules, vendor review, and privacy/security sign-off completed before real data use.
- **Reliability:** defined service objectives, dependency monitoring, safe failure behavior, rate limits, alert routing, incident runbook, and tested rollback/fallback to existing support flow.
- **Usability/accessibility:** representative agents complete core tasks; keyboard navigation, readable labels, error states, and accessibility review pass the team's applicable standard.
- **Readiness:** training, support documentation, change communications, named on-call/operational owners, and escalation paths are in place.

## 4. Onboarding and adoption (Prosci ADKAR)

Apply the [Prosci ADKAR framework](https://www.prosci.com/methodology/adkar) as an enablement checklist, not as evidence of adoption:

| ADKAR | Action | Evidence to collect |
|---|---|---|
| Awareness | Explain why the pilot exists, what is and is not automated, and how the agent remains accountable. | Agent can explain purpose and boundaries. |
| Desire | Involve agents in case selection, workflow design, and feedback review; address concerns without coercion. | Participation and qualitative trust feedback. |
| Knowledge | Provide short task-based training on source checking, editing, rejecting, escalation, and privacy. | Training completion and scenario-based knowledge check. |
| Ability | Practice in shadow mode; provide sandbox, manager coaching, and job aids. | Observed task completion and error patterns. |
| Reinforcement | Share outcomes transparently, close the feedback loop, recognize useful corrections, and retrain after changes. | Repeat use, quality trend, and closed feedback actions. |

## 5. Adoption and outcome metrics (Google HEART)

Use the [Google HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) to balance use with user outcomes. Define denominators, cohort, window, privacy controls, and baseline before pilot.

| HEART dimension | Candidate measure | Guardrail / interpretation |
|---|---|---|
| Happiness | Agent-reported usefulness and trust pulse; customer CSAT for eligible cases | Segment by case type; small samples are directional, not conclusive. |
| Engagement | Eligible cases where an agent opens a suggestion; edits, dismissals, and source views | Usage is not value; inspect reasons and avoid adoption quotas. |
| Adoption | Trained eligible agents active in a defined period; eligible case coverage | Compare with invited/eligible users; report opt-in and exclusions. |
| Retention | Trained agents who continue appropriate use across pilot weeks | Distinguish appropriate non-use from disengagement. |
| Task success | Time to a correct, policy-compliant first response; first-contact resolution / reopen rate | Compare to pre-pilot baseline and matched case types; do not trade quality for speed. |

**Guardrails:** critical policy error rate, citation validity, unsafe/inaccurate suggestion rate, human override/discard rate, customer complaints/reopens, privacy/security incidents, availability, and support tickets. Review weekly during pilot. Pause on any critical safety/privacy event; define exact numerical stop thresholds with owners before Stage 2.

## 6. Support and operations

- **Tier 0:** in-product boundaries, quick-start guide, known limitations, and “how to report a bad suggestion.”
- **Tier 1:** team lead handles workflow and access questions; records case type, time, and severity.
- **Tier 2:** product/engineering owns defects, model/retrieval evaluation, integration health, and release changes.
- **Tier 3:** security/privacy and vendor escalation for data, safety, or security incidents.
- **Operations:** daily pilot health check; weekly quality/adoption review; versioned prompt, model, and knowledge changes; auditable suggestion/approval events with minimum necessary data; documented fallback to existing queue.
- **Incident response:** disable suggestions or affected intents, keep existing support operation available, preserve approved incident evidence, notify accountable owners, investigate root cause, and re-enable only after explicit sign-off.

## 7. Risks, dependencies, and mitigations

| Risk / dependency | Impact | Mitigation / owner |
|---|---|---|
| Outdated or conflicting policy knowledge | Incorrect promise or customer harm | Named knowledge owner, source version/date, freshness SLA, citation checks, expiry/withdrawal process. |
| Unsupported answer or misleading confidence | Agent over-trusts a draft | Confidence is not proof; show evidence, uncertainty, abstention/escalation, offline tests, ongoing audits. Product + support quality. |
| Sensitive data sent to model/vendor | Privacy or contractual breach | Data-flow review, minimization/redaction, approved provider/settings, retention controls, access logging. Security/privacy. |
| Agents treat suggestion as authoritative | Quality and trust decline | Mandatory review, practical training, edit/discard support, observed workflows, transparent limitations. Support lead. |
| Integration, identity, or permissions incomplete | Wrong account context or operational outage | Least privilege, verified identity binding, sandbox testing, failure-safe design, no send on integration failure. Engineering. |
| Bias, language, or accessibility gaps | Unequal quality / exclusion | Evaluate by relevant user and case segments; accessibility testing; constrain unsupported languages; human escalation. Product + responsible AI. |
| Metrics incentivize unsafe speed or usage | Gaming and lower outcomes | Pair speed with quality/CSAT guardrails; no agent quotas; analyze opt-out and case mix. Analytics + support ops. |
| Unclear ownership or incident response | Slow containment | Assign decision makers, runbook, on-call path, escalation SLAs before pilot. Sponsor. |

**Dependencies:** stakeholder-approved use case and excluded intents; access to representative, permissioned test data; policy source owners; model/provider approval; ticketing/identity integration; analytics instrumentation; security/privacy review; frontline capacity and training.

## 8. Prioritized next backlog

| Priority | Item | Value / acceptance evidence | Dependency |
|---|---|---|---|
| P0 | Validate workflow and pilot scope with agents | Observed baseline; agreed eligible/excluded intents; recorded stakeholder decisions | Stakeholder workshop |
| P0 | Approve data flow and threat/privacy review | Signed data inventory, retention, access and provider decision; blockers resolved | Security/privacy |
| P0 | Build representative offline evaluation set | Versioned cases and human rubric; release gate thresholds agreed; critical failures block | Policy owners, support QA |
| P0 | Connect approved knowledge with traceable citations | Every material policy claim has a valid current source; stale/missing source abstains | Knowledge governance |
| P0 | Implement human approval, audit, and safe fallback | No send without deliberate approval; edit/discard/escalate logged; failure routes to existing workflow | Identity/ticketing integration |
| P1 | Instrument HEART and quality guardrails | Baseline and pilot metrics computed with cohort/denominator and privacy review | Analytics, privacy |
| P1 | Create training, support, and incident runbooks | Agents pass scenario practice; leads can pause pilot and restore fallback | Product, support ops |
| P1 | Run shadow pilot and review results | Time-boxed cohort; weekly evidence reviews; no critical incidents; sponsor go/no-go | P0 gates |
| P2 | Accessibility and broader language evaluation | Representative users complete tasks; unsupported segments documented | Research, design, localization |
| P2 | Expand only after a separate release decision | New cohort/intent passes same gates; support capacity and monitoring proven | Pilot evidence |

## 9. Workshop and governance cadence

Use the [Scrum Guide Sprint Review](https://scrumguides.org/scrum-guide.html) principle: inspect a working increment with stakeholders, discuss outcomes and changes in context, and adapt backlog priorities. This demo is not a formal sprint review unless it is held with the relevant team and used to inspect an increment.

- **Demo/workshop:** walk the prototype, distinguish evidence from hypotheses, capture feedback and decisions in [`stakeholder-feedback-log.md`](stakeholder-feedback-log.md).
- **Weekly pilot review:** support quality, agent feedback, HEART measures, guardrails, incidents, and backlog reprioritization.
- **Go/no-go:** sponsor, product, support operations, security/privacy, and engineering review gates and unresolved risks. No automatic progression based only on usage or time.
- **Change management:** re-evaluate training, evaluation set, and approvals for material model, prompt, source, or scope changes.

## References

- [Scrum Guide — Sprint Review](https://scrumguides.org/scrum-guide.html)
- [Prosci ADKAR](https://www.prosci.com/methodology/adkar)
- [Google HEART paper](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/)
- [Aha! release-management checklist](https://www.aha.io/roadmapping/guide/release-management/what-is-a-good-product-launch-checklist)
