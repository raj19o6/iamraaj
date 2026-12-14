# Design: the film cut

iamraaj.in plays like a movie, by the owner's choice (Dec 2026). One page, white, text only; the opening titles stay black, so the curtain opens onto a bright screen.
Files: `public/index.html`, `public/assets/film.css`, `film.js` (scroll reveals) and `boot.js` (runs in the head:
the opening titles and the `js` / `played` classes). Files, not inline, so the Content-Security-Policy stays strict;
no inline `style` attributes either (stagger delays are classes `.d1`-`.d4` or set by film.js).
`404.html` still uses the older light kit (`system.css`, `motion/`, `layout/`).

## Sequence

1. **Opening titles** (`.intro`, ~14.5s: film leader 3-2-1 (0.7s a number), the "Jayraj Patel Pictures" studio card, "presents", a 23-card reel, title, poster credits; once a visit, skippable by any key/click/scroll, off under reduced motion
   and without JS; `?intro` forces it): "Jayraj Patel presents", a reel of demo domains and stack words flicking
   past faster and faster, the IAMRAAJ.IN title slam with a light pass, then black bars part like a curtain.
2. **Title card:** JAYRAJ / PATEL (second line outlined) rises as the curtain parts; role, lead, two buttons, and a
   poster-style billing block (Now, Since, Stack, Based in).
3. **Ticker:** "Now showing" the five demo domains.
4. **Scene 01, the work:** the five live demos as full-width cards that stack over each other (sticky), in the
   intro's card colours; "Also starring" lists the client projects.
5. **Scene 02, the credits:** experience as a centred credits roll, 70% / 60% box-office numbers, education.
6. **Scene 03, cast and crew:** skills as end credits (label left of the gutter, names right).
7. **Scene 04, coming soon:** a dark teaser for bAdmin (India-ready admin panels via MCP) in three acts: DPDP, GST, payroll.
8. **Closing card:** "Now casting: Your project", Email Raaj.

## Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | Page |
| `--ink` | `#0a0a0a` | Text, solid button |
| `--muted` / `--dim` | `#555555` / `#7a7a7a` | Body copy / labels |
| `--teal` / `--teal-hi` | `#256f82` / `#1f6475` | Demo card, role line, numbers, links, focus |
| `--putty` | `#e9e0d2` | Demo card |

## Type

Hanken Grotesk 700 uppercase with tight tracking (-0.05em) for titles; small capitals tracked .3em for labels;
the system monospace for the logo, dates, domains and logins.

## Motion

Only transform and opacity. Reveals rise in once on scroll; the reel cards shrink and dim as they leave (CSS view
timeline) and the top progress line follows the scroll (CSS scroll timeline), where the browser supports them.
Everything rests under reduced motion; with no JavaScript every line shows.
