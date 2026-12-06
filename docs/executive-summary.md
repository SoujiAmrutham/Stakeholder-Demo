# Executive summary — SupportFlow AI

**Decision requested:** approve a gated, internal pilot discovery and build phase—not a general release.

## Recommendation: launch with conditions

The current deliverable is an interactive, static prototype for an AI-assisted support workflow. It demonstrates how a trained agent could review a grounded draft, edit it, and retain responsibility for the customer response. It is not connected to an AI model, customer systems, a knowledge base, or outbound messaging.

Proceed to a limited internal pilot only after the release gates in the [productization plan](productization-plan.md) are met. Until then, do not expose it to customers, process real customer data, or enable autonomous refunds, account changes, or sending.

## Value hypothesis (not a measured result)

For support agents handling repetitive, low-risk queries, a cited and editable first draft may reduce time spent searching for policy and composing replies while preserving response quality. Validate this against a pre-pilot baseline. The dashboard values currently shown (including 67% AI assisted and 94% CSAT) are illustrative demo data and must not be represented as observed results.

## Evidence and gaps

- **Evidence:** working UI interactions; four synthetic case examples; visible source cue and human-review warning.
- **Not evidence:** model quality, groundedness, productivity improvement, customer satisfaction, adoption, or security readiness.
- **Critical gaps:** user research, approved knowledge corpus, model and retrieval evaluation, privacy/security review, identity and access controls, system integrations, reliable monitoring, support ownership, and a rollback-tested pilot.

## Conditions for pilot

1. Named product, support, security/privacy, and engineering owners approve scope and risk.
2. A representative offline evaluation meets agreed quality and safety thresholds; critical unsupported claims and disallowed content have zero tolerance in the release test set.
3. Real source citations resolve to current, permission-appropriate documents; sensitive/high-risk cases are excluded or escalated.
4. Agent approval is mandatory; no autonomous customer communication or account-changing action.
5. Baseline, success metrics, data retention, audit trail, incident path, and rollback are tested.
6. A small opt-in internal cohort completes role-based training before any pilot traffic.

## Executive decision

Approve time-boxed discovery and gated pilot preparation. Defer external launch until pilot evidence demonstrates task success and quality without worsening customer outcomes, privacy, or agent trust. See the [productization plan](productization-plan.md) for milestones and decision criteria.
