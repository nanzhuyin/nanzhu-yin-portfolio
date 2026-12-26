# Cinematic Intelligence — Design Contract

## 1. Intent

The site presents Nanzhu Yin’s research and teaching. The first screen introduces his work on language models and smart contract auditing. Published and accepted papers link to persistent records. The project list describes completed work. Contact details are limited to email.

The system must preserve the real content, three locales, dark/light themes, static export, GitHub Pages base path, CV download, project filters and disclosure, links, and reduced-motion support.

## 2. Open Design sources and synthesis

Three installed Open Design systems were compared:

1. **After Hours Editorial** — kept: title-card hierarchy, chapter metadata, restrained grain, staged reveals. Rejected: magenta, cursor glow, fashion styling, timed slide wipes.
2. **Field Notes Editorial** — kept: paper-like light theme, serif/sans hierarchy, honest unknown states, readable data storytelling. Rejected: pastel card collection and dashboard views.
3. **Swiss Creative Mode** — kept as the structural base: high-contrast typography, disciplined grid, theme parity, strong labels, keyboard-safe interactions. Rejected: multicolour palette cycling, hard brutalist shadows, presentation controls.

The resulting system is original to this project. It uses Swiss precision as the frame, an editorial research log as the content model, and cinematic chapter pacing as the motion language.

## 3. Visual system

The colour tokens in `app/globals.css` pair a charcoal canvas (#131211) with copper (#f29a6a), or ivory paper (#f8f5ed) with oxide (#a34219). Use the local display serif for names, chapter headings and paper titles. Use the sans-serif stack for reading, and the monospace stack for indices, dates and figure captions.

The main column is capped at 84rem. At large sizes, the hero pairs a 48% text column with a 52% illustration. Below 761px the illustration follows the introduction. The header switches to its compact menu below 1150px. Maintain 44px touch targets, visible keyboard focus and enough scroll padding to keep anchors below the fixed header.

## 4. Interactions

| Location | Behaviour |
| --- | --- |
| Navigation | The active indicator follows scroll position. The central capsule shrinks on scroll and expands into a two-column menu on narrow screens. Escape returns focus to the trigger. |
| Hero | Three original parametric studies share a mesh. Arrows and horizontal swipes change the surface. Pause stops the animation. Offscreen and hidden tabs stop drawing. |
| Controls | Short elastic press feedback and a single sweep of the download border highlight primary actions. |
| Research | Selecting a topic changes the stacked cards. Three SVG drops merge and separate as the new card settles. |
| Projects | A temporary canvas disperses the previous filter underline. Details fold from their top edge and stay out of the tab order when closed. |
| Theme | The new theme moves in symmetrically from both sides. Without View Transitions the palette changes immediately. |
| Timeline and papers | Disclosure rows, hairlines and links keep the emphasis on reading dates and citations. |
| Contact | The email opens a mail client. Copying the address gives feedback and falls back to text selection. Both CVs are available here. |

Respect reduced motion throughout. Content should remain readable before client hydration. The 404 page shares the site controls, illustration marks and return link.

## 5. Content and local builds

- Keep Simplified Chinese, Traditional Chinese and English in sync. `data/publications.ts` supplies titles and statuses to both papers and projects.
- Keep the original résumé layout in `cv/zh.tex` and `cv/en.tex`. Compile with pdfLaTeX. The downloadable files are `public/cv.pdf` for Chinese and `public/cv-en.pdf` for English. Both Chinese locales use the Chinese PDF.
- Use `npm run typecheck`, `npm run lint` and `npm run build`. The build exports static files to `out/`. Verify both the root path and the GitHub Pages prefix `/nanzhu-yin-portfolio` with the environment variables in the existing workflow.
- Check both themes, all navigation links, the short-screen menu, locale persistence, rapid filter and theme changes, keyboard controls and CV links. Keep any deployment separate from local testing.
