# NBME Self-Assessment Review

## Extract and cluster the form result

- Read the form report and record the form identifier, score, correct count and missed count before analyzing any item.

- List every missed item with its system, the answer the user chose and the correct answer.

- Cluster the misses by system and by error pattern such as mechanism confusion or first step calibration.

- Name the exact form in every summary so the source stays unambiguous.

## Mark coverage from correct items

- Mark an objective covered from a correct item only when the item topic directly matches that objective.

- Leave correct items with no direct objective match unmarked and list them separately.

- Leave objectives already covered unchanged when a correct item matches them.

- Flip a previously covered objective back to in progress when the user missed a question on that topic.

- Apply the flip back rule only to objectives the dashboard already shows as covered.

- Verify every marking change in the saved dashboard state and report the new covered count.

## Build miss cards for missed topics

- Build one miss card per missed topic and extend the existing miss digest instead of creating a separate artifact.

- Write two check questions per card with the USMLE Question Writing skill and use a new patient for each question.

- Balance the correct answer positions across the new questions so no letter dominates.

- End every explanation with Other angles one liners on what the stem did not ask.

- Add a filter for the new form section and a short patterns panel that names the miss clusters.

## Verify and report the review

- Verify card counts, check counts, answer balance and the filter in the page data before delivery.

- Drive the live page when the user asked for a live check and state plainly what was checked only in a copy.

- Report the score, the miss clusters, the objectives marked covered, the objectives flipped back and the items left unmarked.

- Keep the dashboard as the coverage record. Digest progress is tracked in the digest itself (localStorage, per-card mark-complete, per-day and overall counters) — completing a digest card never marks the objective covered on the Study Dashboard.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Offer a walkthrough case on the largest miss cluster when the user wants teaching before the next form.

- Reuse the miss cards as the source for a later drill instead of writing new questions from scratch.
