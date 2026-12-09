# Copy-paste prompts

Attach the relevant kit files when you use these. Replace anything in
[BRACKETS] with your own details. The prompts assume the setup in
README.md; the "Rules" block at the end applies to all of them.

## Prompt 1 — Build my study dashboard

> Build me a study dashboard for my clerkships. I have attached my
> objective files ([LIST THEM, e.g. internal-medicine.js,
> pediatrics.js, psychiatry.js] — one file per rotation, each with
> sections, groups, and plain-string objectives; a leading ★ marks
> high-yield).
>
> It must have:
> - A rotation switcher (one button per rotation) that swaps the whole
>   view: heading, stats, deck, coverage map, and objective list.
> - A "Continue Learning" deck at the top: a swipe-through deck of
>   not-yet-covered topics I can mark studied or in progress.
> - Tap-to-cycle objective status: to do → in progress → done.
> - Per-rotation progress, notes, and exam target dates, tracked
>   separately for each rotation.
> - Search, section filters, a high-yield filter, and a per-section
>   coverage map.
> - Export/import covering all rotations in one file, where importing
>   one rotation never wipes another's progress.
>
> My first rotation is [ROTATION] and my exam target date is [DATE].
> Keep my progress saved; digest-style pages I use for review must NOT
> overwrite this dashboard's record.

## Prompt 2 — Check daily for updates from the web version

> Set up a daily check for updates to my study objectives from the web
> version of my dashboard. Once a day:
>
> 1. Fetch the current objective files from
>    https://github.com/madalfad/clerkshipObjx — specifically the raw
>    files under src/data/ (internal-medicine.js, pediatrics.js,
>    psychiatry.js, and any other rotation file there).
> 2. Diff each file against my local copy.
> 3. Report what changed, grouped as: new objectives added, objectives
>    removed, and objectives reworded.
> 4. Apply additions automatically. Do NOT apply removals or rewordings
>    without my confirmation.
>
> Important context for this check: objective IDs are hashed from the
> objective's text, so rewording an objective resets its progress.
> Flag every reworded objective as progress-affecting. If a fetch
> fails, say so plainly — a failed fetch is not proof that nothing
> changed. Do not create any other recurring schedule from this
> request.

## Prompt 3 — Build (or extend) a digest dashboard for a week

> [For a new rotation: first build me the rotation's objectives file
> in the same format as my existing objective files, based on the
> national curriculum for [SPECIALTY] and published clerkship
> objectives from prominent medical schools, with specific thresholds
> and criteria and ★ on the must-not-miss items. Show it to me before
> using it.]
>
> Build [WEEK N, DATES] of my [SPECIALTY] digest into my existing
> digest dashboard — extend the same single dashboard, do NOT create
> a separate artifact for this week or for individual days. This
> week's objectives are: [PASTE THE WEEK'S GROUPS/OBJECTIVES, or point
> to the week's section of your pace plan].
>
> Format: one day-deck per day, 5 cards per day. Each card has
> framework bullets, discriminators/thresholds, first move, and
> classic traps, plus 2 self-check MCQs with tap-to-answer grading.
> Every question must follow the NBME item-writing guide in the
> attached nbme-question-writing files, and every post-answer
> explanation must end with an "Other angles" block of stem-specific
> one-liners covering what that stem did not ask. Navigation: a day
> selector with per-day check counts, cross-day search, and a
> high-yield filter. Completion is tracked in the digest itself via
> localStorage: per-card mark-complete, per-day and overall counters,
> a Completed filter, and a Reset. Completing a digest card must NEVER
> mark the objective covered on my Study Dashboard. Verify the card
> count, day switching, search, filter, and completion persistence
> across a reload before telling me it is ready. Follow the full
> procedure in DIGEST-PLAYBOOK.md.

## Prompt 4 — Build a week-by-week pace plan

> Build me a week-by-week pace plan for [SPECIALTY]. My rotation
> starts [START DATE] and lasts [N] weeks; I must take the shelf by
> [SHELF DATE]. I have [TOTAL] objectives in [N] sections (attached).
> Assign whole groups to weeks so the weekly totals sum to the total,
> keep the final week lighter with the last day before the exam as
> review only, and keep any holiday week lighter. Show me the plan
> before I start using it.

## Prompt 5 — Mark a batch done on the dashboard

> I finished [BATCH: e.g. the Week 2 digest / NBME Form X]. Mark the
> corresponding objectives covered on my dashboard: map the batch to
> objectives, de-duplicate against my current state, and report the
> new count. Mark only direct topic matches — leave items with no
> matching objective unmarked rather than forcing them. Do not mark
> anything else.

## Prompt 6 — Run a walkthrough case + drill

> Run a walkthrough case on [TOPIC], one question at a time, then a
> 3-question drill. Rules: after the case, the drill questions must
> use brand-new patients/scenarios and test each concept from a
> different angle (concept transfer, not answer memorization). All
> questions follow the attached NBME item-writing guide. Present
> choices as in-message buttons, one question at a time. If I say I
> don't know something, teach it directly and move on — don't press
> me to guess first. Mark objectives covered only if I say so.

## Prompt 7 — Recreate the Study Dashboard from its source, as a fresh fullstack app

> Recreate my Study Dashboard as a fresh fullstack app, starting from
> a clean slate, using the attached `study-dashboard/` source as the
> exact implementation — React client in `client/`, server actions in
> `server/src/`, Drizzle migrations in `drizzle/`. Do not redesign it;
> build this source. The objective catalogs it embeds are
> internal-medicine.js, pediatrics.js, and psychiatry.js (also in
> `objectives/` — one file per rotation, each with sections, groups,
> and plain-string objectives; a leading ★ marks high-yield). Start
> with 0 objectives covered on every rotation.
>
> It must have:
> - A rotation switcher (IM / PEDS / PSYCH, one button per rotation)
>   that swaps the whole view: heading, stats, deck, coverage map,
>   and objective list.
> - Per-rotation progress (covered / in progress / untouched),
>   tracked separately for each rotation.
> - A "Continue Learning" deck at the top: a swipe-through deck of
>   not-yet-covered topics I can mark studied or in progress.
> - Tap-to-cycle objective status: to do → in progress → done.
> - Per-objective notes, and per-rotation exam target dates.
> - Search, section filters, a high-yield filter, and a per-section
>   coverage map.
> - Export/import of all state in one file, where importing one
>   rotation never wipes another's progress.
>
> Start with a clean slate: 0 objectives covered on every rotation.
> Keep the objective text exactly as written in the attached files —
> do not reword anything, because objective IDs are hashed from the
> text. Do not include any personal progress, notes, scores, or
> target dates from anywhere else; this is a fresh build. Verify the
> objective counts per rotation before telling me it is ready
> (IM 204 objectives / 39 stars, Peds 182 / 32, Psych 151 / 34).

## Prompt 8 — Create the digest dashboards as static artifacts

> Create my three digest dashboards as static artifacts, one artifact
> per dashboard, using the attached HTML files in dashboards/ as the
> source — upload each HTML file as its artifact's source and do not
> rewrite the content:
>
> - im-digest-dashboard.html — Internal Medicine digest, 204 cards.
> - peds-digest-dashboard.html — Pediatrics digest, 156 cards.
> - psych-digest-dashboard.html — Psychiatry digest, Week 1 only,
>   22 cards (a starter, not the full rotation).
>
> Each dashboard already has its completion tracking built in
> (per-card mark-complete, per-day and overall counters, Completed
> filter, Reset, stored in the browser's localStorage). Do not add a
> second tracking system and do not wire the dashboards to my Study
> Dashboard — completing a digest card must never mark an objective
> covered there. The dashboards contain no personal data; keep it
> that way — no names, no progress, no scores. Verify each artifact
> serves and its card count matches before telling me it is ready.

## Rules that apply to every prompt above

- The Study Dashboard is the coverage record. Digest completion is
  tracked in the digest itself (localStorage) and never overwrites
  the dashboard — completing a digest card never marks an objective
  covered.
- Mark objectives covered only when the user says a batch is done.
- Every review question follows the NBME item-writing guide, and
  every digest explanation ends with an "Other angles" block.
- Objective IDs are hashed from objective text: never reword an
  objective casually.
- Verify a deliverable before announcing it ready; if a check only
  ran in a sandbox copy and not the live page, say so plainly.
