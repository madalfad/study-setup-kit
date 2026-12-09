# Digest Dashboard Playbook — detailed instructions

This is the full build procedure behind the digest dashboards in this
setup. The README gives the overview; this file is the version you
follow step by step when a new week starts. The example file
(`examples/peds-week1-digest-dashboard.html`) shows the finished
result for one week.

## 0. The shape, in one paragraph

One dashboard per rotation — never one artifact per day or per week.
Each week extends the same dashboard with that week's day-decks. Each
day-deck is one day's run of 5 cards. Each card teaches one topic and
carries 2 self-check questions. Completion is tracked in the digest
itself (see section 6): marking a card complete, answering its
checks, and the per-day and overall counters all persist in the
browser across visits. Completing a digest card NEVER marks the
objective covered on the Study Dashboard — the Study Dashboard
remains the only coverage record, and objectives are marked covered
there only when the student says a batch or deck is done.

## 1. Before you build: inputs you need

1. The rotation's objectives file, in the same format as the files in
   `objectives/` (sections → groups → plain-string objectives).
2. That rotation's week-by-week pace plan (see
   `pace-plan-template.md`), with the current week's groups and
   objective count.
3. The NBME question-writing files in `nbme-question-writing/`.
4. The previous week's day-decks, if this is an extension — you are
   adding to the same dashboard, not starting a new one.

## 2. Map the week to days (do this first, on paper)

1. List the week's objectives in the pace plan's order.
2. Group them into 7 days (or fewer, if the week is shorter) of 5
   cards each. Cards are not objectives one-to-one: a card teaches
   one topic, and a topic may be one objective, part of a large
   objective, or two closely related objectives combined.
3. If the week's objectives don't fill 5 cards × days exactly, do
   NOT pad with filler content and do NOT drop objectives. Instead:
   - Fewer cards than slots: add applied worked-example cards for
     the week's hardest skills (worked dosing calculations, a growth
     chart plotted and interpreted across visits, a fluid calculation
     worked end to end). Real worked examples, not summary cards.
   - More topics than slots: split a large topic across two cards
     (e.g. history-taking split into "history components" and
     "triadic interview"), or move the overflow topic to the
     following week's first day and note the shift in the pace plan.
4. Order the days so each day is self-contained: a student should be
   able to do one day's 5 cards in a single sitting without needing
   the next day's cards.
5. Write the day map down (day → card topics) before generating any
   card content. Example — Pediatrics Week 1 (33 objectives, 35
   cards):
   - Day 1: history components, triadic interview, age-appropriate
     examination approach, age-specific vital signs, newborn
     examination.
   - Day 2: ENT examination, hydration assessment, the acutely ill
     child, growth-chart plotting, constitutional vs. pathologic
     short stature.
   - Day 3: milestones, developmental screening instruments, red
     flags for delay, Tanner staging and puberty, presentation
     format.
   - Day 4: notes (admission/progress/outpatient), teach-back,
     HEADSS interview, handoff, vaccine-hesitancy counseling.
   - Day 5: assent and parental permission, minor consent,
     abuse recognition and mandatory reporting, surrogate
     decision-making, medical home and care coordination.
   - Day 6: health disparities, CBC interpretation,
     electrolytes/blood gas interpretation, urinalysis and culture,
     chest radiograph.
   - Day 7: skeletal survey, weight-based dosing, BSA-based dosing,
     worked example (dosing calculations with Holliday-Segar
     fluids), worked example (growth chart plotted and interpreted
     across three visits).

## 3. Card anatomy (every card, no exceptions)

Each card has exactly these parts, in this order:

1. **Title** — the topic, stated plainly (e.g. "Febrile neonate
   evaluation", not "Fever in babies — everything you need to know").
2. **Framework bullets** — the core content: definition, key
   distinctions, and the reasoning chain. Keep bullets short and
   factual; no motivational filler, no "it's important to note".
3. **Discriminators/thresholds** — the numbers and cutoffs that
   decide the answer (ages, vital-sign ranges, lab cutoffs, score
   thresholds, time windows). If a topic has no meaningful number,
   say which finding discriminates instead.
4. **Tables and diagrams** — when a table or diagram would make
   the topic clearer, include it in the card (developmental
   milestones by age and domain, Apgar components and scoring, and
   the like). A card must contain all information necessary to
   understand the topic, while remaining succinct and to the
   point — no filler, no restating the objective line.
5. **First move** — the single next step for the classic
   presentation.
6. **Classic traps** — 2–4 named pitfalls, each stated as the wrong
   move and why it's wrong (e.g. "discharging a febrile neonate
   after a normal urinalysis alone — UTI is only one source").
7. **2 self-check MCQs** with tap-to-answer grading (see section 4).

Mark a card high-yield (★) only if its topic is a starred objective
in the objectives file. The high-yield filter must show exactly the
starred cards — no more, no fewer.

## 4. Writing the self-check questions

Every question must pass the NBME guide in `nbme-question-writing/`.
The rules that get violated most often, so check these explicitly:

- One concept per question, tested as application in a vignette —
  never isolated recall, never trivia, never a zebra when a common
  problem tests the same concept.
- Vignette opens with age, sex, site of care, presenting complaint,
  and duration, in the first sentence. Every fact in the vignette is
  true; no red herrings.
- One lead-in ending in "most likely" or "most appropriate". The
  stem plus lead-in alone must let the reader generate the answer
  without seeing the options (cover-the-options rule — test this
  before shipping the question).
- Five options, A–E, homogeneous (all diagnoses, all next steps, or
  all mechanisms), ordered alphabetically or numerically, short and
  plausible, each distractor wrong along exactly one clear
  dimension.
- Banned: negative lead-ins, "all of the above", "none of the
  above", absolutes ("always"/"never") in options, frequency terms
  ("often"/"usually") in the stem, and any cueing (the correct
  answer must not be the longest, most detailed, or grammatically
  cued option, and must not repeat stem wording that the distractors
  don't).
- Balance correct-answer positions across the whole set: roughly
  20% each across A–E, no letter dominating, no predictable
  pattern (never default the correct answer to B; don't give the
  two questions on one card the same answer letter by default).
  Count the distribution before shipping and reshuffle option order
  until it is balanced.
- Never reuse a vignette, patient, numbers, or scenario from a
  walkthrough case or guided session in a follow-up question. Change
  the patient, the presentation, and the dimension tested, so the
  question tests concept transfer rather than answer memorization.

## 5. Explanations and "Other angles"

Every post-answer explanation has two parts, in this order:

1. **Explanation** — state the concept, tie the correct answer to
   the specific clues in the vignette, then name what each
   distractor represents and which clue rules it out. Every
   distractor gets a ruling-out line, not just the plausible ones.
2. **Other angles** — a block of stem-specific one-liners covering
   what that stem did NOT ask. At least two lines per explanation.
   Examples of the kind of angle to add:
   - The question asked about diagnosis → add the best step in
     management and the confirmatory test.
   - The question asked about severity staging → add the
     management threshold and the complication to watch for.
   - The question asked about a mechanism → add the classic
     discriminator and the drug or exposure that causes it.
   - The question asked about first-line therapy → add the
     contraindication and the second-line option.
   Generic angles ("know the differential") do not count — each line
   must be specific to that stem.

## 6. Navigation, behavior, and completion tracking

- A day selector at the top of the dashboard that switches the
  visible day-deck. Each day shows its own check count (e.g. "Day 3:
  6/10 checks").
- Cross-day search: typing a term jumps to the day containing the
  matching card.
- A high-yield (★) filter that shows only starred cards for the
  selected scope.
- Tap-to-answer grading on every question: tapping an option
  immediately marks it correct or incorrect, shows the explanation
  (with Other angles), and updates the counters.
- Completion tracking lives in the digest itself, in the browser's
  localStorage, and persists across visits (current rule, set
  Dec 8, 2026). Each card has a mark-complete control; the
  dashboard shows a per-day completed count and an overall
  completed count, offers a Completed-only filter, and offers a
  Reset that clears the digest's stored progress. Say this on the
  page itself so nobody mistakes digest progress for dashboard
  coverage.
- Digest progress is per browser and per device: it does not sync
  anywhere, and clearing browser data clears it.
- The dashboard never writes to the Study Dashboard. The Study
  Dashboard remains the only coverage record, and objectives are
  marked covered there only when the student says a batch or deck
  is done. Completing a digest card never marks its objective
  covered.

## 7. Verification checklist (before announcing it ready)

Check every item. If a check only ran in a sandbox copy and not on
the live page, say so plainly when delivering — do not present a
sandbox check as a live one.

- [ ] Card count: 5 cards per day × number of days, matching the
      day map from section 2.
- [ ] Every week objective from the pace plan appears in at least
      one card; no objective silently dropped.
- [ ] High-yield filter shows exactly the starred cards.
- [ ] Day switching works and per-day check counts update.
- [ ] Search jumps to the correct day for a term in a later day.
- [ ] Every question has 5 options, one valid answer, and an
      explanation that rules out every distractor.
- [ ] Every explanation ends with an Other angles block of at
      least 2 stem-specific lines.
- [ ] Answering a question updates the counters and the day's chip.
- [ ] Marking a card complete persists across a reload; the
      per-day and overall counters and the Completed filter agree
      with it; Reset clears it.
- [ ] No console errors; no overflow on a narrow (mobile) screen.
- [ ] No new artifact was created for this week — the week was
      added to the existing rotation dashboard.

## 8. Common pitfalls

- **One artifact per day/week.** This is the clutter the single
  dashboard exists to avoid. Extend, don't duplicate.
- **Cards that just restate the objective.** A card must teach the
  topic (framework, discriminators, first move, traps), not
  paraphrase the objective line.
- **Questions copied from a walkthrough case.** New patients, new
  numbers, new angle — always.
- **Rewording objectives to fit a card.** Objective wording is
  frozen: IDs are hashed from the text, so a reword resets that
  objective's progress on the Study Dashboard. Change the card, not
  the objective.
- **Reproducing practice-exam items.** Teach the missed concept in
  paraphrase with original questions; never reproduce exam question
  text.
- **Treating digest completion as coverage.** A completed digest
  card is a study record, not a covered objective. Mark objectives
  covered on the Study Dashboard only when the student says a
  batch or deck is done.
- **Announcing "ready" on a sandbox check.** Verify on the live
  page, or qualify the delivery.
