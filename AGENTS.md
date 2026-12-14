<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# UI Design System (redesigned 2026-12-15, owner direction)

Diamond Head Trail-inspired pattern (not copied assets/text):
- Fonts: Oswald condensed uppercase display headings (font-serif token), Inter body.
- Palette: dark teal-navy header/footer (#0B2E35 / #071E24), amber primary CTAs (#F5A623, dark text), white/seafoam section rhythm.
- Header: dark, uppercase nav, amber "Book a tour", live-conditions strip underneath (real moon %, best reliable bay, blackout warnings, forecast link).
- Eyebrow labels (amber, tracking wide) + uppercase H2s via SectionHeader; stat chips in heroes.
- Cards/buttons sharper: rounded-lg/md, not pills (chips/badges may stay pill).
- Footer: dark, Plan/Explore/About sitemap columns; affiliate disclosure lives in footer only (+ /affiliate-disclosure page).
- Glow honesty: dated overrides in src/data/glow-overrides.ts cap scores (Mosquito Bay blackout); never present overridden bay as good chance.
- Keep 8-point spacing, container widths, grid/card stretch, image aspect rules from previous system.
