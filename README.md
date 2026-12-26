# Rene's Developer Notes & Portfolio

Personal developer portfolio, open-source project index, and engineering blog by [@rene9ate](https://github.com/rene9ate).

## What's inside

- `index.html` — home page with selected projects and latest posts
- `projects.html` — project index (Jinda, McPulse, Sticky Notes, Rainbow Pomodoro)
- `blog.html` — writing archive
- `about.html` — about page
- `posts/` — full long-form engineering notes:
  - `mcd-mcp.html` — wiring McDonald's MCP into a mood-first ordering assistant
  - `edgeone-domain.html` — shipping Jinda on EdgeOne, TLS SNI behavior, and subdomain rules
  - `sticky-note-canvas.html` — architecture notes on a 1,630-line single-file sticky notes app

## Design

Static site with zero build step and zero external runtime dependencies. Default theme is a warm minimalist editorial style (`#FAF8F4` warm paper background, `#1A242C` ink text, pine green accent, amber highlights), with 4 switchable presets (Warm / Rust / Grid / Dark). Long-form posts use a 720px reading measure with a sticky table of contents on desktop.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```
