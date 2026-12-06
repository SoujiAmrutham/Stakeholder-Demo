# SupportFlow AI — Stakeholder demo and productization strategy

**A self-contained, interactive prototype and productization workshop pack for a human-reviewed AI customer-support copilot.**

> **Scenario notice:** The brief did not include an existing product, customer research, or operational data. SupportFlow AI is an illustrative demo scenario created to make the workshop concrete. All names, conversations, performance figures, and product behaviors in the prototype are sample data—not customer evidence, a production system, or measured results.

## Review the artifacts

1. **Run the prototype:** open [`index.html`](index.html) directly in a modern browser. No install, build, account, API key, or network connection is required. (The optional web font falls back to system fonts.)
2. **Follow the 6-minute executive walkthrough:** [`docs/demo-script.md`](docs/demo-script.md). The working prototype is the presentation artifact; a recording has not been made.
3. **Review the recommendation:** [`docs/executive-summary.md`](docs/executive-summary.md).
4. **Review release planning:** [`docs/productization-plan.md`](docs/productization-plan.md).
5. **Capture real workshop outcomes:** [`docs/stakeholder-feedback-log.md`](docs/stakeholder-feedback-log.md). It is deliberately an empty capture template; no real stakeholder session has occurred.
6. **Review the enterprise strategy memo:** [`docs/stakeholder-productization-strategy.md`](docs/stakeholder-productization-strategy.md). It includes the stakeholder map, engagement plan, adoption scorecard, productization strategy, and prioritized 90-day plan. Assumptions and proposed thresholds are explicitly identified; they are not pilot results.

## Prototype workflow

- Select a sample support conversation from the priority inbox.
- Inspect the static sample summary, unverified policy-source label, and draft reply.
- Edit the draft, provide sample feedback, or use the approve control.
- Search the sample queue, explore navigation, or open a simulated new conversation.
- Try narrow/mobile layouts by resizing the browser.

**Safety boundary:** AI assistance, feedback, approval, metrics, and customer intake are simulated in-browser. No AI model is called, no data is persisted, no customer is contacted, and no response is actually sent. The demo UI explicitly marks the content as illustrative.

## Repository contents

| Path | Purpose |
|---|---|
| [`index.html`](index.html) | Working, responsive support-workspace prototype |
| [`styles.css`](styles.css) | Prototype styling and responsive layout |
| [`app.js`](app.js) | Sample interactions and UI state |
| [`docs/demo-script.md`](docs/demo-script.md) | Timed executive demo, talk track, and evidence caveats |
| [`docs/executive-summary.md`](docs/executive-summary.md) | One-page launch recommendation |
| [`docs/productization-plan.md`](docs/productization-plan.md) | Scope, release gates, adoption, operations, risks, and backlog |
| [`docs/stakeholder-feedback-log.md`](docs/stakeholder-feedback-log.md) | Workshop capture template and decision/action register |
| [`docs/stakeholder-productization-strategy.md`](docs/stakeholder-productization-strategy.md) | Leadership strategy memo, stakeholder matrix, adoption scorecard, and 90-day plan |

## References and method

- [Scrum Guide — Sprint Review](https://scrumguides.org/scrum-guide.html): inspect the increment with stakeholders and adapt the product backlog.
- [Prosci ADKAR](https://www.prosci.com/methodology/adkar): structure role-based adoption around awareness, desire, knowledge, ability, and reinforcement.
- [Google HEART paper](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/): organize user-outcome measures around Happiness, Engagement, Adoption, Retention, and Task success.
- [Aha! product launch checklist](https://www.aha.io/roadmapping/guide/release-management/what-is-a-good-product-launch-checklist): prompt cross-functional launch readiness planning.

## Local validation

Open `index.html`, then verify case switching, search, edit/approve, feedback, navigation, and the new-conversation dialog. This project intentionally has no build step or runtime dependencies.
