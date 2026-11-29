# 🎬 90-Second Demo Video Script

**Project**: Celebrate (Flagsmith Experimentation Hackathon — Track 01: Test Something Real)  
**Presenter**: Dhruv Jain  
**Pacing**: Clear, engaging, ~130–140 words per minute (~210 words total).

---

### [0:00 – 0:15] The Problem
> *"Hey everyone! When people visit an event-planning service like Celebrate to plan a birthday or wedding, their biggest fear isn't cost — it's the perceived time and chaos of organizing it. A generic call-to-action like **'Get started'** creates friction and uncertainty, causing early drop-offs before users ever explore what's possible."*

---

### [0:15 – 0:35] What I Built & The Hypothesis
> *"To solve this, I built **Celebrate** — a fast, lightweight event-planning landing page with an active A/B experiment powered by Flagsmith.  
> My hypothesis is simple: **A benefit-led CTA — 'Plan my celebration in 2 minutes' — will achieve a higher click-through rate than a generic 'Get started' button.**"*

---

### [0:35 – 0:55] How Flagsmith Powers It
> *(Screen share: Switching between variants & showing live telemetry)*  
> *"Under the hood, we use the modern `@flagsmith/flagsmith` SDK with a 50/50 multivariate flag `cta_variant`. Each visitor gets an anonymous identity pinned in localStorage so their experience is completely sticky.  
> When a visitor lands, we track the `page_view` exposure. When they click the CTA, the SDK immediately flushes a `cta_click` conversion event directly to Flagsmith's event ingestion pipeline — with safe local fallback if offline."*

---

### [0:55 – 1:15] Results (Stated Honestly)
> *(Screen share: Showing the /#results view and Flagsmith dashboard)*  
> *"Looking at our A/B Results dashboard: we display 100% real data. Our production site is deployed and collecting live visitor telemetry. Early traffic shows promising click-through activity on the benefit-led variant. As our sample size expands, Flagsmith's Experimentation engine computes the statistical confidence and p-values to validate our winner."*

---

### [1:15 – 1:30] What I'd Do Next
> *"With Flagsmith, once statistical significance is reached, we can promote the winning copy to 100% with zero code deploys. Next, I’d experiment with personalised onboarding flows segmented by event type — birthdays versus weddings.  
> That's Celebrate — testing something real with Flagsmith. Thank you!"*
