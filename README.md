# 🎉 Celebrate — Flagsmith A/B Experimentation

> **Submission for "Toggle Wars: The Flagsmith Experimentation Hackathon"**  
> **Track 01: Test Something Real**

**Celebrate** is a high-performance landing page for a celebration-planning service (curating venues, caterers, photographers, and schedules for birthdays, weddings, and milestone gatherings). This project runs an active A/B conversion experiment powered by Flagsmith Feature Flags and Experimentation.

- 🌐 **Live Public URL**: [https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/](https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/)
- 📊 **Live A/B Results Dashboard**: [https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/#results](https://dhruvjaink07.github.io/celebrate-flagsmith-experiment/#results)
- 🐙 **GitHub Repository**: [https://github.com/dhruvjaink07/celebrate-flagsmith-experiment](https://github.com/dhruvjaink07/celebrate-flagsmith-experiment)

---

## 📌 Problem

In event planning, prospective customers frequently hesitate on landing pages due to perceived complexity and anxiety about the time and effort required to organize an event. Traditional generic calls-to-action like **"Get started"** create high cognitive friction and vague expectations, resulting in early drop-offs before the user ever initiates the planning journey.

---

## 💡 Hypothesis

> **"A benefit-led CTA (*'Plan my celebration in 2 minutes'*) achieves a higher click-through rate than a generic CTA (*'Get started'*)."**

By explicitly framing the value proposition around friction reduction and immediate outcome (planning in just 2 minutes), visitors are more inclined to commit to the initial step.

---

## 🚩 Flag Setup

The experiment is orchestrated dynamically via Flagsmith:

- **Flag Key**: `cta_variant` *(with automatic fallback support for `show_demo_button`)*
- **Type**: Multivariate Feature Flag
- **Client SDK**: `@flagsmith/flagsmith` (v12)
- **Safe Fallback**: If the flag is unavailable or network fails, the application defaults safely to `control` (*"Get started"*).
- **Identity Pinning**: Every visitor is assigned a stable anonymous identity stored in `localStorage` (`celebrate_visitor_id`) to ensure sticky bucketing across reloads and multi-page visits.

### Variations

| Variant | Value | Copy | Rationale |
| :--- | :--- | :--- | :--- |
| **Control** (50%) | `control` | `"Get started"` | Baseline standard call-to-action. |
| **Treatment** (50%) | `benefit` | `"Plan my celebration in 2 minutes"` | Benefit-led, outcome-driven proposition with clear time constraint. |

---

## 📊 Metric & Conversion Tracking

Events are ingested directly into Flagsmith's Experimentation pipeline:

- **Primary Metric**: `cta_click`
  - Triggered when a visitor clicks the hero CTA button.
  - Payload tracks the visitor ID and assigned variant (`control` or `benefit`).
- **Exposure / Impression Metric**: `page_view`
  - Fired on initial page load upon flag evaluation to record variant exposure.
- **Secondary Metric**: `waitlist_signup`
  - Triggered when a visitor submits their email to the VIP early access form.

---

## ⚖️ Traffic Split

- **Target Audience**: 100% of incoming visitors.
- **Allocation**: 50% Control / 50% Benefit.
- **Statistical Engine**: Evaluated via Flagsmith's Experimentation analytics dashboard.

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Clone and Install
```bash
git clone https://github.com/dhruvjaink07/celebrate-flagsmith-experiment.git
cd celebrate-flagsmith-experiment
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Add your Flagsmith Client-Side Environment Key:
```env
VITE_FLAGSMITH_ENV_KEY=your_flagsmith_client_environment_key
```

### 4. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📸 Screenshots

| Landing Page (Control: "Get started") | Landing Page (Treatment: "Plan my celebration in 2 minutes") |
| :---: | :---: |
| ![Control Variant](https://raw.githubusercontent.com/dhruvjaink07/celebrate-flagsmith-experiment/main/screenshots/control.png) | ![Benefit Variant](https://raw.githubusercontent.com/dhruvjaink07/celebrate-flagsmith-experiment/main/screenshots/benefit.png) |

| Flagsmith Experiment Dashboard | Real-Time Telemetry Feed |
| :---: | :---: |
| ![Flagsmith Dashboard](https://raw.githubusercontent.com/dhruvjaink07/celebrate-flagsmith-experiment/main/screenshots/dashboard.png) | ![Telemetry Feed](https://raw.githubusercontent.com/dhruvjaink07/celebrate-flagsmith-experiment/main/screenshots/events.png) |

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Feature Flags & Experimentation**: `@flagsmith/flagsmith` (JavaScript/React SDK)
- **Deployment**: GitHub Pages via GitHub Actions CI/CD
- **Styling**: Modern Vanilla CSS (Zero bloated UI dependencies)
