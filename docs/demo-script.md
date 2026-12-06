# Executive demo script — SupportFlow AI

**Target length:** 6 minutes (within the 5–8 minute brief)

**Audience:** executive sponsor, support operations, frontline team lead, product, security/privacy

**Presentation artifact:** working browser prototype at [`../index.html`](../index.html). No recording has been produced.

## Before the meeting

- Open `index.html` in a browser and select the Jamie Davis case.
- Confirm the DEMO DATA badge is visible; use a browser zoom that keeps the conversation and draft in view.
- State up front that this is a simulated prototype: no model call, live customer data, or actual email delivery. Figures are illustrative, not measured outcomes.
- Keep [`productization-plan.md`](productization-plan.md) and [`stakeholder-feedback-log.md`](stakeholder-feedback-log.md) ready for the workshop.

## Talk track and run of show

### 0:00–0:50 | Problem, user, goal, value

“Support teams spend time finding policy, writing repetitive replies, and checking whether a response is safe to send. Our target first user is a trained support agent handling routine billing, access, and shipping questions, with a support lead accountable for quality. The product goal is to make a grounded, editable first draft available inside the agent workflow—not to automate customer decisions. We will test whether that reduces handling effort without lowering customer satisfaction or increasing policy errors. The dashboard numbers on screen are illustrative placeholders, not measured results.”

**Ask:** “Which support moment costs your team the most time today?”

### 0:50–1:35 | Queue and prioritization

Show the four sample conversations and search. Select Jamie Davis’s “Refund for duplicate charge.”

“The workflow starts with the human-owned priority inbox. Agents can see the customer request and context before any suggestion is considered. Search and case navigation are prototype interactions; integrations and real queue prioritization do not exist yet.”

**Evidence:** working local interaction; four curated synthetic examples. No evidence of production throughput, accuracy, or customer impact.

### 1:35–3:20 | Important workflow: grounded draft, reviewed by a person

Read the duplicate-charge request. Point to the AI summary, Billing & Refund Policy source label, confidence indicator, and draft.

“This static example summarizes the request and proposes a cautious response. Notice it does not promise a refund: it asks the agent to verify the two transactions first. There is no model score: the UI explicitly marks the source label as unverified. In a product release, the source must be a real, current, permission-checked policy, and we must test that claims are traceable to it.”

Click **Edit**, make a small wording change, then **Done editing**. Click **Approve & send**.

“The intended control is human review. In this prototype approval only changes an illustrative count and shows a notice; it does not send anything. Live sending must remain behind an explicit agent action and audit record.”

**Ask:** “What would you need to verify before sending this to a customer?”

### 3:20–4:10 | Exceptions and boundaries

Select Riley’s account-access case. Point out the warning not to request a password. Show feedback buttons and the new-conversation dialog.

“The assistant should avoid asking for secrets and should route uncertainty or sensitive account actions to a person. The feedback buttons and intake dialog are local simulations. There is no model, CRM, ticketing, auth, or feedback pipeline behind this screen.”

**Ask:** “Which request types must never receive an AI draft, and where should they route?”

### 4:10–5:00 | What is done, incomplete, risky

“Done: an interactive prototype for four synthetic cases; a review/edit/approve concept; a policy-source cue; and a launch plan with measurable gates. Incomplete: customer discovery, live integrations, secure identity and permissions, production retrieval/model evaluation, telemetry, accessibility testing, support runbooks, and operational ownership. Risks: unsupported policy claims, sensitive-data exposure, overreliance on draft confidence, and adoption failure. Manual work remains: the agent verifies identity and facts, checks the policy, edits the reply, makes any refund or account decision, and owns escalation.”

### 5:00–6:00 | Recommendation and decision

“Recommendation: **launch with conditions**, as a small, internal, human-reviewed pilot only after all release gates are met. Do not launch to customers or enable autonomous actions. Today we need agreement on the pilot cohort, excluded/high-risk request types, baseline measurement, named operational owners, and who can approve the privacy/security and quality gates.”

**Close with decisions:** capture each decision, objection, action owner, and due date in [`stakeholder-feedback-log.md`](stakeholder-feedback-log.md). If a decision is unresolved, record it as unresolved rather than implying agreement.

## Demo evidence ledger

| Claim or screen | Evidence in this repository | Status |
|---|---|---|
| Agent can switch between sample requests | Working browser interactions | Demonstrated; synthetic data |
| Assistant provides an editable reply | Curated static response templates | Demonstrated; not AI-generated |
| Reply cites a policy source | Static source label, not a document integration | UI concept only |
| Agent can approve a response | Local UI notice | Simulated; nothing sent |
| Queue/KPI performance | Illustrative numbers in UI | Not measured; must not be used as an outcome claim |
| User need and willingness to adopt | No customer research supplied | Unknown; validate before pilot |
