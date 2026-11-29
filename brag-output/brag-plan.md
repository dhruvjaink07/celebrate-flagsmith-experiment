# Brag Plan: Celebrate (Flagsmith Experimentation)

## What is this app?
Celebrate is an event-planning service running a live, real-world A/B conversion experiment powered by Flagsmith to prove that benefit-led CTAs dramatically increase customer action over generic ones.

## The angle
"Don't guess what converts — test something real." We pit standard generic SaaS copy ("Get started") against benefit-focused copy ("Plan my celebration in 2 minutes") on a real production app with Flagsmith's multivariate flags and event telemetry.

## Hook (first 2-3 seconds)
Big bold question: "Which CTA actually gets clicked?" Side-by-side comparison cards with Flagsmith logo badge.

## Key moments (the middle)
- The Hero UI reveal with dynamic multivariate flag `cta_variant` swapping variants in real-time.
- The live interaction: user click triggers `cta_click` event streamed instantly into Flagsmith's event pipeline.
- The live telemetry feed and A/B Results Dashboard displaying transparent, honest conversion telemetry.

## Outro / punchline
"Toggle Wars: Test Something Real with Flagsmith." Live URL and GitHub link.

## User flow worth showing
1. Visitor lands → Flagsmith evaluates anonymous visitor identity & assigns variant.
2. User clicks CTA → Real-time `cta_click` conversion event flushes to Flagsmith.
3. Telemetry updates → Results view proves measurable conversion impact.

## Tone
- Preset: `polished`
- Creative direction: Modern tech launch trailer showcasing live experimentation and real-time telemetry.
- Interpretation: Fast-paced yet completely readable, clean typography, vibrant neon indigo/pink gradients, snappy UI animations.

## Format: landscape — 1920x1080
## Duration: 18.0 seconds

## Visual identity (from the project)
- Background: `#0f172a` to `#1e1b4b` (Dark violet/slate gradient)
- Accent: `#ec4899` (Hot pink) & `#6366f1` (Indigo)
- Text: `#f8fafc` & `#94a3b8`
- Display font: System sans-serif / Inter
- Strongest visual element: Gradient hero text, glowing pill badges, and real-time event dispatcher cards.

## Share copy (draft)
We pitted "Get started" against "Plan my celebration in 2 minutes" on our Celebrate landing page using Flagsmith Experimentation — here's what happened in production.

## Audio direction
- Role: Rhythmic tech bed with crisp interaction sounds.
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (upbeat, cheerful acoustic pop groove at 120.19 BPM)
- Music treatment: Fade in from 0s, steady volume, smooth swell at reveal, fade under final logo.
- Strong cues: 1.60s, 3.70s, 5.80s, 8.96s, 12.65s, 17.39s.

## Storyboard

### Scene 1 — The Hook (0.0s – 3.7s)
- **Visual**: "Which CTA actually converts?" Two cards appear side by side: "Get started" vs "Plan my celebration in 2 minutes".
- **Beat-locked**: 1.60s (comparison cards appear).
- **Audio**: Music kicks in with energetic pulse.

### Scene 2 — The Experiment Engine (3.7s – 7.8s)
- **Visual**: Celebrate Hero Section reveals. Flagsmith badge glows. 50/50 multivariate split active.
- **Beat-locked**: 5.80s (Flagsmith connected badge pulse).

### Scene 3 — Live Telemetry in Action (7.8s – 13.0s)
- **Visual**: Simulated click on "Plan my celebration in 2 minutes". Event Dispatcher lights up: `✓ cta_click`, `✓ page_view` flushed to Flagsmith API (`HTTP 202 Accepted`).
- **Beat-locked**: 8.96s (CTA click), 12.65s (Event confirmation pill).

### Scene 4 — Results & Outro (13.0s – 18.0s)
- **Visual**: A/B Results Dashboard card sweeps in with real metrics table. Final title: "Celebrate × Flagsmith — Track 01: Test Something Real".
- **Outro**: Live URL `dhruvjaink07.github.io/celebrate-flagsmith-experiment/`.
- **Beat-locked**: 17.39s (Final logo lock).
