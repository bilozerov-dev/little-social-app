# Idea: AI sim builder (future)

**Status:** planned, not started (noted 2026-12-23). To be implemented later by an agent swarm.

## What

Build a Sims 4 sim from a **text prompt or real-life photos** (e.g. a celebrity). The tool collects the CC (custom content) needed, fits the CAS slider values, generates a skin-detail overlay texture, and exports a household the game can import (tray files + `.package`).

## Why it's feasible

Hand-made versions already exist: downloadable celebrity sims are slider values, plus a custom skin-overlay `.package`, plus a list of CC to install. As of Dec 2026 nothing automates this end to end. What exists: manual tools (TS4 Skininator), an EA patent for photo → sim (granted 2021, never shipped), and web "Sims filters" that only make images.

## Stages (roughly easiest → hardest)

1. **Prompt → base-game CAS parts.** An LLM picks from the CAS-part catalog.
2. **Find CC** via the CurseForge API. Store links, don't re-upload files (creator licensing). This fits the `ts4_resource` table.
3. **Photos → slider values.** Detect face landmarks, render the TS4 head mesh, and optimize the slider values until the render matches the photos (inverse rendering).
4. **Photos → UV face texture → skin overlay `.package`.** The hardest stage, and the one that carries most of the likeness.
5. **Pack the tray/household files.** This shares format work with [the household feature](../sims4-household.md).

## Caveats

- How close the likeness gets is limited by the slider range and the game's stylized art. "Clearly recognizable" is realistic. "Photoreal" isn't.
- Front + profile photos work much better than a single selfie.
- Photo-based textures of real people are deepfake-adjacent, so the app needs a content policy before hosting them.

## Suggested first step

Let users upload a *hand-made* photo-based sim, and have the app parse it and show what it's built from (sliders, overlays, CC).
