# Claude Development & Automated Visual Inspection Guidelines

This repository contains a responsive developer portfolio built using HTML, CSS, JavaScript, and Tailwind CSS.

## Primary Execution Objective
1. **Target Reference Screenshot:** Defines layout, structure, padding, fonts, and styling.
2. **User Resume/CV:** Provides authentic data (name, skills, experience, projects) to replace placeholder text.
3. **Automated Puppeteer MCP Tool:** Used by Claude to take live screenshots of `index.html` during the verification loops.

---

## Technical Stack & Local Server Setup
* **HTML5:** Semantic markup (`<header>`, `<main>`, `<section>`, `<footer>`).
* **Tailwind CSS:** Utility-first styling (mobile-first responsive classes).
* **JavaScript:** Clean ES6+ logic for interaction.
* **Local Preview Target:** `http://localhost:3000` (or local file path `file:///<path_to_index.html>`).

---

## Automated 3-Phase Comparison Workflow

When instructed to align the page or run visual QA, Claude must execute the following automated loop using the `puppeteer-mcp` tools:

### Phase 1: Data Integration & Initial Capture
1. Map user CV content into the HTML structure based on the target design layout.
2. Execute Puppeteer MCP actions:
   * Navigate to the local build (`puppeteer_navigate`).
   * Capture a full-page screenshot (`puppeteer_screenshot`).
3. Visually inspect the generated PNG against the target reference screenshot.

### Phase 2: Discrepancy Analysis & Code Refinement (Round 1 & 2)
1. Compare the live Puppeteer screenshot against the target reference across metrics:
   * **Grid & Alignment:** Column widths, container margins, card paddings, flex alignments.
   * **Typography:** Font sizes, weights, line heights, text wrapping (especially multi-line CV descriptions).
   * **Visual Attributes:** Background gradients, border colors, drop shadows, element spacing.
2. Apply targeted edits to `index.html` and Tailwind utility classes to resolve discrepancies.
3. Re-run `puppeteer_screenshot` to verify changes in real time.

### Phase 3: Final Verification (Round 3)
1. Execute a final `puppeteer_screenshot` pass.
2. Verify visual fidelity, responsive behavior, clean Tailwind class structure, and proper semantic HTML tag usage.
3. Provide a brief summary of adjustments made during the visual audit iterations.

---

## MCP Browser Tool Execution Notes
* Always use `fullPage: true` during `puppeteer_screenshot` calls to capture long full-page layouts.
* Ensure viewport dimensions match standard screens (Default width: 1440px or 1280px).