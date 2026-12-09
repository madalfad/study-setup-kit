# Study Setup Kit — README

A portable clerkship study setup: an objective tracker dashboard,
daily digest dashboards for review, NBME-style question-writing
rules, and a repeatable way to build more digest weeks and a Miss
Digest from practice self-assessment forms. Everything in this kit
is shared content — no personal data. Each student starts from a
clean slate and their progress stays their own.

## What's in this kit

- `objectives/` — one objectives file per rotation, in the same
  format: sections → groups → plain-string objectives, with a
  leading `★` marking high-yield items.
  - `internal-medicine.js` — 204 objectives, 39 stars, 7 sections.
  - `pediatrics.js` — 182 objectives, 32 stars, 7 sections.
  - `psychiatry.js` — 151 objectives, 34 stars, 9 sections.
- `dashboards/` — ready-made digest dashboards, one HTML file per
  rotation. Each card teaches one topic and carries 2 self-check
  questions.
  - `im-digest-dashboard.html` — 204 cards, rebuilt in the same
    format as the Peds and Psych dashboards.
  - `peds-digest-dashboard.html` — 156 cards.
  - `psych-digest-dashboard.html` — 22 cards, Week 1 only (see the
    note below).
- `nbme-question-writing/` — the NBME item-writing rules every
  review question in this setup must follow
  (`SKILL.md` plus `references/nbme-item-writing-rules.md`).
- `nbme-self-assessment-review/` — the skill for reviewing a
  practice self-assessment form and building a Miss Digest from its
  misses (`SKILL.md` plus `MISS-DIGEST-GUIDE.md`).
- `examples/peds-week1-digest-dashboard.html` — a working example:
  one week of a digest dashboard (7 day-decks × 5 cards) as a single
  HTML file. Open it in a browser to see the format, and compare it
  with the day map in `DIGEST-PLAYBOOK.md`.
- `DIGEST-PLAYBOOK.md` — the detailed, step-by-step digest build
  procedure: mapping a week to days, card anatomy, question-writing
  checks, explanations and "Other angles", navigation and completion
  tracking, and the verification checklist to run before announcing
  a week ready.
- `prompts.md` — copy-paste prompts for setting up the dashboard,
  the daily update check, pace plans, digest dashboards, marking
  batches done, and walkthrough cases with drills.
- `pace-plan-template.md` — a blank week-by-week pace plan to fill
  in per rotation.

## How to use it, in order

### 1. Create the Study Dashboard from `study-dashboard/`

Paste Prompt 7 from `prompts.md`, attaching the files in
`study-dashboard/`. That folder is the exact source of the Study
Dashboard — a fullstack app (React client, server actions, Drizzle
migrations) — copied without its saved state, so it starts from a
clean slate: 0 objectives covered on every rotation. Build from
this source instead of designing a new dashboard: it has a rotation
switcher (IM / PEDS / PSYCH), per-rotation progress (covered / in
progress / untouched), per-objective notes, per-rotation target
dates, a "Continue Learning" deck at the top, and export/import of
all state in one file. The Study Dashboard is the coverage record —
the only place objectives are marked covered, and only when the
student says a batch or deck is done. The three files in
`objectives/` are the same catalogs the dashboard embeds, kept
separate so they can be updated independently (see "Keeping the
objectives up to date" below).

### 2. Create the three digest dashboards from `dashboards/`

Paste Prompt 8 from `prompts.md`, attaching the three HTML files in
`dashboards/`. Each becomes one static artifact, using the HTML file
as its source. The digests are for review, not for coverage:
completion is tracked in the digest itself (see below), and
completing a digest card never marks its objective covered on the
Study Dashboard.

### 3. Build further weeks with the skills and the playbook

- Fill in `pace-plan-template.md` for the rotation (Prompt 4 in
  `prompts.md`).
- Each week, extend the same rotation digest with that week's
  day-decks following `DIGEST-PLAYBOOK.md` (Prompt 3 in
  `prompts.md`). One dashboard per rotation — never one artifact per
  day or per week.
- Every new question follows the NBME guide in
  `nbme-question-writing/`, and every post-answer explanation ends
  with an "Other angles" block of stem-specific one-liners covering
  what that stem did not ask.
- After a walkthrough case, follow-up drill questions must use
  brand-new patients and scenarios and test each concept from a
  different angle (concept transfer, not answer memorization).

## Completion tracking (current rule, set Dec 8, 2026)

Digest dashboards track completion in the digest itself, in the
browser's localStorage: per-card mark-complete, per-day and overall
counters, a Completed filter, and a Reset. Progress persists across
visits in that browser, is per browser and per device, and does not
sync anywhere. Clearing browser data clears it. The Study Dashboard
remains the coverage record; objectives are marked covered only when
the student says a batch or deck is done.

## How to find updates to the objectives

The source of truth is the web version of the dashboard at
https://clerkships.madalfad.me and the public repository at
https://github.com/madalfad/clerkshipObjx. To get the latest
objectives, fetch the current files from the repository's main
branch under `src/data/` (for example
`https://raw.githubusercontent.com/madalfad/clerkshipObjx/main/src/data/internal-medicine.js`)
and swap them in for the files in `objectives/`. Or set up the daily
check with Prompt 2 in `prompts.md`, which diffs the files and
reports additions, removals, and rewordings.

One rule that matters whenever you update: objective IDs are hashed
from the objective's text. Never reword an objective casually —
editing an objective's wording resets that one objective's progress
on the Study Dashboard. Treat any upstream wording change as a
progress-resetting event, and apply removals and rewordings only
after confirming, so nobody's progress is silently reset. If a fetch
fails, say so plainly — a failed fetch is not proof that nothing
changed.

## Building the NBME Miss Digest

The Miss Digest is deliberately not included in this kit — each
student builds their own from their own practice forms. After
finishing a practice self-assessment form, follow
`nbme-self-assessment-review/SKILL.md` and
`nbme-self-assessment-review/MISS-DIGEST-GUIDE.md`:

1. Review the form report and cluster the misses by system and by
   error pattern (mechanism, classic association, next step).
2. Mark coverage from the correct items on the Study Dashboard: only
   direct topic matches, and flip a previously covered objective
   back to in progress when a question on that topic was missed.
3. Build one miss card per missed topic — original questions only,
   never reproduced exam text — and extend the existing Miss Digest
   instead of creating a separate artifact. Two check questions per
   card, balanced answer positions, Other angles on every
   explanation, a filter for the new form section, and a short
   patterns panel naming the miss clusters.

## What is NOT in this kit (on purpose)

- No Miss Digest cards. The Miss Digest is built from each student's
  own practice forms, so it cannot be shared pre-made.
- No personal progress, no notes, no target dates, no scores, and no
  names or email addresses. Everyone starts from a clean slate.
- The Study Dashboard's saved state is not in the kit: its database
  (progress, notes, target dates) was deliberately left out, so
  everyone starts clean. Its source code is in `study-dashboard/`
  — build the dashboard from that source with Prompt 7.

## A note on the Psychiatry digest

`dashboards/psych-digest-dashboard.html` covers Week 1 only
(22 cards, clinical skills). It is a starter, not the full rotation.
Extend it week by week with the playbook, the same way the other
digests were built.

## Sources

- Tracker app and web version: https://github.com/madalfad/clerkshipObjx
  and https://clerkships.madalfad.me
- Pediatrics curriculum basis: COMSEP (Council on Medical Student
  Education in Pediatrics) national curriculum; published clerkship
  objectives from Johns Hopkins, University of Washington, George
  Washington University, and University of Nebraska Medical Center;
  Bright Futures for health supervision; CDC immunization schedule.
- Psychiatry objectives basis: the NBME Psychiatry subject-exam
  outline and published clerkship objectives from East Tennessee
  State University, University of North Dakota, Drexel University,
  George Washington University, and Des Moines University.
- Question-writing basis: NBME, *Constructing Written Test Questions
  for the Basic and Clinical Sciences* (Case & Swanson).
