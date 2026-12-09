import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { api, type ApiResponse } from "./api";
import { catalog, type Objective, type ObjectiveSection } from "./objectives";
import { pediatricsCatalog } from "./pediatrics";
import { psychiatryCatalog } from "./psychiatry";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";

const FIELDS = actionFields<typeof Actions>();

type StudyState = ApiResponse<typeof api, "getStudyState">;
type StudyStatus = StudyState["progress"][number]["status"];
type FlatObjective = Objective & { sectionNum: string; sectionTitle: string; groupTitle: string };
type Filter = "all" | StudyStatus | "priority";
type Rotation = "im" | "pediatrics" | "psychiatry";
type RotationCatalog = { name: string; short: string; sections: ObjectiveSection[] };
type TransferSnapshot = { statuses: Array<{ objective_id: string; status: "learning" | "covered" }>; scopeIds: string[]; expanded: string[] };

const ROTATION_ORDER: Rotation[] = ["im", "pediatrics", "psychiatry"];
const ROTATION_CATALOGS: Record<Rotation, RotationCatalog> = { im: catalog, pediatrics: pediatricsCatalog, psychiatry: psychiatryCatalog };
const ROTATION_NAMES: Record<Rotation, string> = { im: "Internal Medicine", pediatrics: "Pediatrics", psychiatry: "Psychiatry" };
const sectionKey = (rotation: Rotation, num: string) => `${rotation}:${num}`;
const allSectionKeys = () =>
  new Set(ROTATION_ORDER.flatMap((rotation) => ROTATION_CATALOGS[rotation].sections.map((section) => sectionKey(rotation, section.num))));
const flattenCatalog = (data: RotationCatalog): FlatObjective[] =>
  data.sections.flatMap((section) => section.groups.flatMap((group) => group.items.map((item) => ({
    ...item,
    sectionNum: section.num,
    sectionTitle: section.title,
    groupTitle: group.title,
  }))));

const DEFAULT_TARGET_DATE = "2026-10-25";
const STATUS_ORDER: StudyStatus[] = ["not_started", "learning", "covered"];
const STATUS_GLYPH: Record<StudyStatus, string> = { not_started: "○", learning: "◐", covered: "●" };
const STATUS_LABEL: Record<StudyStatus, string> = { not_started: "To do", learning: "In progress", covered: "Done" };

function formatTargetDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "Oct 25";
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function App() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rotation, setRotation] = useState<Rotation>("im");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(allSectionKeys);
  const [noteOpen, setNoteOpen] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [dateEditing, setDateEditing] = useState(false);
  const [dateDraft, setDateDraft] = useState(DEFAULT_TARGET_DATE);
  const [transferMessage, setTransferMessage] = useState("");
  const [undoSnapshot, setUndoSnapshot] = useState<TransferSnapshot | null>(null);
  const [resetArmed, setResetArmed] = useState(false);
  const [nextOffset, setNextOffset] = useState(0);

  const study = useQuery({ queryKey: ["study-state"], queryFn: () => api.getStudyState({}) });

  const activeCatalog = ROTATION_CATALOGS[rotation];
  const objectivesByRotation = useMemo<Record<Rotation, FlatObjective[]>>(
    () => ({ im: flattenCatalog(ROTATION_CATALOGS.im), pediatrics: flattenCatalog(ROTATION_CATALOGS.pediatrics), psychiatry: flattenCatalog(ROTATION_CATALOGS.psychiatry) }),
    [],
  );
  const allObjectives = objectivesByRotation[rotation];

  const progressMaps = useMemo(() => {
    const build = (items: FlatObjective[], allowLegacy: boolean) => {
      const map = new Map<string, StudyState["progress"][number]>();
      for (const row of study.data?.progress ?? []) map.set(row.objective_id, row);
      // Position-based legacy IDs predate the content-hash IDs and were only
      // ever written for Internal Medicine; both catalogs reuse the same
      // sX-gY-iZ shape, so the fallback must not leak across rotations.
      if (allowLegacy) {
        for (const item of items) {
          if (!map.has(item.id)) {
            const legacyRow = map.get(item.legacyId);
            if (legacyRow) map.set(item.id, legacyRow);
          }
        }
      }
      return map;
    };
    return { im: build(objectivesByRotation.im, true), pediatrics: build(objectivesByRotation.pediatrics, false), psychiatry: build(objectivesByRotation.psychiatry, false) };
  }, [objectivesByRotation, study.data?.progress]);
  const progressMap = progressMaps[rotation];

  const getStatus = (id: string): StudyStatus => progressMap.get(id)?.status ?? "not_started";

  const statusMutation = useMutation({
    mutationFn: (input: { objective_id: string; status: StudyStatus }) => api.setObjectiveStatus(input),
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: ["study-state"] });
      queryClient.setQueryData<StudyState>(["study-state"], (old) => {
        if (!old) return old;
        const previous = old.progress.find((row) => row.objective_id === input.objective_id);
        return {
          ...old,
          progress: [
            ...old.progress.filter((row) => row.objective_id !== input.objective_id),
            { objective_id: input.objective_id, status: input.status, note: previous?.note ?? "", updated_at: new Date().toISOString() },
          ],
        };
      });
    },
    onError: (error) => setTransferMessage(error.message),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["study-state"] }),
  });

  const noteMutation = useMutation({
    mutationFn: (input: { objective_id: string; note: string }) => api.saveObjectiveNote(input),
    onError: (error) => setTransferMessage(error.message),
    onSuccess: () => {
      setNoteOpen(null);
      queryClient.invalidateQueries({ queryKey: ["study-state"] });
    },
  });

  const dateMutation = useMutation({
    mutationFn: (input: { target_date: string; rotation: Rotation }) => api.setTargetDate(input),
    onError: (error) => setTransferMessage(error.message),
    onSuccess: () => {
      setDateEditing(false);
      queryClient.invalidateQueries({ queryKey: ["study-state"] });
    },
  });

  const replaceMutation = useMutation({
    mutationFn: (input: { statuses: TransferSnapshot["statuses"]; scopeIds: string[] }) =>
      api.replaceObjectiveStatuses({ statuses: input.statuses, scope_objective_ids: input.scopeIds }),
    onError: (error) => setTransferMessage(error.message),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["study-state"] }),
  });

  const coveredCount = allObjectives.filter((item) => getStatus(item.id) === "covered").length;
  const learningCount = allObjectives.filter((item) => getStatus(item.id) === "learning").length;
  const todoCount = allObjectives.length - coveredCount - learningCount;
  const percent = Math.round((coveredCount / allObjectives.length) * 100);
  const targetDate = study.data?.target_dates?.[rotation] ?? (rotation === "im" ? DEFAULT_TARGET_DATE : "");
  const normalizedQuery = query.trim().toLowerCase();
  const nextCandidates = useMemo(() => {
    const rank = (item: FlatObjective) => {
      const status = getStatus(item.id);
      if (status === "learning") return 0;
      if (item.priority) return 1;
      return 2;
    };
    return allObjectives.filter((item) => getStatus(item.id) !== "covered").sort((a, b) => rank(a) - rank(b));
  }, [allObjectives, progressMap]);
  const nextObjective = nextCandidates.length ? nextCandidates[nextOffset % nextCandidates.length] : undefined;

  const matches = (item: FlatObjective) => {
    const status = getStatus(item.id);
    const filterMatch = filter === "all" || (filter === "priority" ? item.priority : status === filter);
    const queryMatch = !normalizedQuery || `${item.text} ${item.groupTitle} ${item.sectionTitle}`.toLowerCase().includes(normalizedQuery);
    return filterMatch && queryMatch;
  };

  const cycleStatus = (item: FlatObjective) => {
    const current = getStatus(item.id);
    const index = STATUS_ORDER.indexOf(current);
    const next = STATUS_ORDER[(index + 1) % STATUS_ORDER.length] ?? "not_started";
    statusMutation.mutate({ objective_id: item.id, status: next });
  };

  const toggleSection = (sectionNum: string) => {
    const key = sectionKey(rotation, sectionNum);
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const switchRotation = (next: Rotation) => {
    if (next === rotation) return;
    setRotation(next);
    setNextOffset(0);
    setNoteOpen(null);
    setResetArmed(false);
    setDateEditing(false);
  };

  const openNote = (item: FlatObjective) => {
    setNoteOpen(item.id);
    setNoteDraft(progressMap.get(item.id)?.note ?? "");
  };

  const statusOf = (rot: Rotation, id: string): StudyStatus => progressMaps[rot].get(id)?.status ?? "not_started";

  const snapshotFor = (rotations: Rotation[]): TransferSnapshot => ({
    statuses: rotations.flatMap((rot) =>
      objectivesByRotation[rot].flatMap((item) => {
        const status = statusOf(rot, item.id);
        return status === "not_started" ? [] : [{ objective_id: item.id, status }];
      }),
    ),
    scopeIds: rotations.flatMap((rot) => objectivesByRotation[rot].map((item) => item.id)),
    expanded: [...expanded],
  });

  const currentSnapshot = (): TransferSnapshot => snapshotFor([rotation]);

  const exportProgress = () => {
    const statuses: Record<Rotation, Record<string, 1 | 2>> = { im: {}, pediatrics: {}, psychiatry: {} };
    const collapsed: Record<Rotation, Record<string, boolean>> = { im: {}, pediatrics: {}, psychiatry: {} };
    for (const rot of ROTATION_ORDER) {
      for (const item of objectivesByRotation[rot]) {
        const status = statusOf(rot, item.id);
        if (status === "learning") statuses[rot][item.id] = 1;
        if (status === "covered") statuses[rot][item.id] = 2;
      }
      for (const section of ROTATION_CATALOGS[rot].sections) {
        collapsed[rot][section.num] = !expanded.has(sectionKey(rot, section.num));
      }
    }
    const payload = {
      kind: "clerkship-objective-tracker/progress",
      version: 1,
      exportedAt: new Date().toISOString(),
      statuses,
      collapsed,
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `clerkship-progress-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setTransferMessage("Progress exported.");
  };

  const importProgress = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isRecord(parsed) || parsed.kind !== "clerkship-objective-tracker/progress" || parsed.version !== 1 || !isRecord(parsed.statuses)) {
        setTransferMessage("That file is not a Clerkship Objective Tracker export.");
        return;
      }
      const statusesRoot = parsed.statuses;
      const included = ROTATION_ORDER.filter((rot) => isRecord(statusesRoot[rot]));
      if (included.length === 0) {
        setTransferMessage("This export does not include progress for any rotation on this dashboard.");
        return;
      }
      const before = snapshotFor(included);
      const imported: TransferSnapshot["statuses"] = [];
      let skipped = 0;
      let unmatched = 0;
      for (const rot of included) {
        const entries = statusesRoot[rot];
        if (!isRecord(entries)) continue;
        const knownIds = new Set(objectivesByRotation[rot].map((item) => item.id));
        for (const [objectiveId, value] of Object.entries(entries)) {
          if (value !== 1 && value !== 2) {
            skipped += 1;
            continue;
          }
          imported.push({ objective_id: objectiveId, status: value === 1 ? "learning" : "covered" });
          if (!knownIds.has(objectiveId)) unmatched += 1;
        }
      }
      await replaceMutation.mutateAsync({ statuses: imported, scopeIds: before.scopeIds });
      setUndoSnapshot(before);
      const collapsedAll = parsed.collapsed;
      if (isRecord(collapsedAll)) {
        setExpanded((current) => {
          const next = new Set(current);
          for (const rot of included) {
            const collapsedRoot = collapsedAll[rot];
            if (!isRecord(collapsedRoot)) continue;
            for (const section of ROTATION_CATALOGS[rot].sections) {
              const key = sectionKey(rot, section.num);
              if (collapsedRoot[section.num] === true) next.delete(key);
              else next.add(key);
            }
          }
          return next;
        });
      }
      const notes = [`Imported ${imported.length} progress entries for ${included.map((rot) => ROTATION_NAMES[rot]).join(" and ")}.`];
      if (unmatched) notes.push(`${unmatched} do not match the current objective text.`);
      if (skipped) notes.push(`${skipped} invalid status ${skipped === 1 ? "entry was" : "entries were"} skipped.`);
      setTransferMessage(notes.join(" "));
    } catch {
      setTransferMessage("Couldn’t read that file. Choose a valid JSON export.");
    }
  };

  const undoImport = async () => {
    if (!undoSnapshot) return;
    await replaceMutation.mutateAsync({ statuses: undoSnapshot.statuses, scopeIds: undoSnapshot.scopeIds });
    setExpanded(new Set(undoSnapshot.expanded));
    setUndoSnapshot(null);
    setTransferMessage("Import undone. Your earlier progress is restored.");
  };

  const resetProgress = async () => {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    const snapshot = currentSnapshot();
    setUndoSnapshot(snapshot);
    await replaceMutation.mutateAsync({ statuses: [], scopeIds: snapshot.scopeIds });
    setResetArmed(false);
    setTransferMessage(`${activeCatalog.name} progress reset to to do. Notes were kept.`);
  };

  if (study.isPending) {
    return <div className="app-shell state-shell"><SafeAreaTopScrim backgroundColor="var(--paper)" /><div className="loader" /><p>Loading progress…</p></div>;
  }

  if (study.isError) {
    return <div className="app-shell state-shell"><SafeAreaTopScrim backgroundColor="var(--paper)" /><h1>Progress couldn’t load.</h1><p>{study.error instanceof Error ? study.error.message : "Try again in a moment."}</p><button className="solid-button" onClick={() => study.refetch()}>Try again</button></div>;
  }

  return (
    <div className="app-shell">
      <SafeAreaTopScrim backgroundColor="var(--paper)" />
      <main>
        <header className="page-header">
          <div className="header-copy">
            <p className="eyebrow">Clerkship objectives · Shelf goal</p>
            <h1>{activeCatalog.name}</h1>
            <p className="stats-line"><strong>{coveredCount}</strong> complete <span>·</span> <strong>{learningCount}</strong> in progress <span>·</span> <strong>{todoCount}</strong> to go <span>·</span> <strong>{percent}%</strong></p>
            <div className="rotation-switch" role="group" aria-label="Switch rotation">
              {ROTATION_ORDER.map((rot) => (
                <button
                  key={rot}
                  className={rotation === rot ? "rotation-option active" : "rotation-option"}
                  onClick={() => switchRotation(rot)}
                  aria-pressed={rotation === rot}
                >
                  {ROTATION_CATALOGS[rot].short} · {ROTATION_CATALOGS[rot].name}
                </button>
              ))}
            </div>
          </div>
          <div className="target-wrap">
            <button className="target-button" onClick={() => { setDateDraft(targetDate); setDateEditing((value) => !value); }} aria-expanded={dateEditing}>
              <span>Target</span><strong>{targetDate ? `By ${formatTargetDate(targetDate)}` : "Set a date"}</strong>
            </button>
            {dateEditing && (
              <div className="date-popover">
                <label htmlFor="target-date">Exam target date</label>
                <input id="target-date" type="date" value={dateDraft} onChange={(event) => setDateDraft(event.target.value)} />
                <div><button className="solid-button" disabled={!dateDraft || dateMutation.isPending} onClick={() => dateMutation.mutate({ target_date: dateDraft, rotation })}>Save</button><button className="text-action" onClick={() => setDateEditing(false)}>Cancel</button></div>
              </div>
            )}
          </div>
        </header>

        {study.data?.owner_required && <p className="transfer-message" role="status">You’re viewing this tracker as a guest. Saved progress is only visible to its owner, and changes won’t save.</p>}
        <section className="continue-card" aria-labelledby="continue-heading">
          <div className="continue-topline">
            <div><p className="eyebrow">Continue learning</p><h2 id="continue-heading">One topic at a time</h2></div>
            <span className="queue-count">{nextCandidates.length} left</span>
          </div>
          {nextObjective ? (
            <div className="topic-card">
              <p className="topic-path"><span>{nextObjective.sectionNum}</span>{nextObjective.sectionTitle} / {nextObjective.groupTitle}</p>
              <p className="topic-text">{nextObjective.priority && <b className="star" aria-label="High-yield">★</b>}{nextObjective.text}</p>
              <div className="topic-actions">
                <button className="topic-button active-topic" onClick={() => { statusMutation.mutate({ objective_id: nextObjective.id, status: "learning" }); setNextOffset((value) => value + 1); }}>◐ In progress</button>
                <button className="topic-button done-topic" onClick={() => statusMutation.mutate({ objective_id: nextObjective.id, status: "covered" })}>● Studied</button>
                <button className="next-topic" onClick={() => setNextOffset((value) => value + 1)} aria-label="Show another topic">Next topic →</button>
              </div>
            </div>
          ) : (
            <div className="topic-complete"><span>●</span><p><strong>All objectives are studied.</strong><br />Reopen any topic below if it needs another pass.</p></div>
          )}
        </section>

        <section className="coverage" aria-labelledby="coverage-heading">
          <div className="section-label-row"><h2 id="coverage-heading">Coverage map</h2><span>{allObjectives.length} objectives</span></div>
          <div className="coverage-grid">
            {activeCatalog.sections.map((section) => {
              const items = allObjectives.filter((item) => item.sectionNum === section.num);
              return (
                <button key={section.num} className="coverage-section" onClick={() => document.getElementById(`section-${section.num}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} aria-label={`Go to ${section.title}`}>
                  <span className="coverage-title"><b>{section.num}</b>{section.title}</span>
                  <span className="coverage-cells" aria-hidden="true">{items.map((item) => <i key={item.id} className={`cell cell-${getStatus(item.id)}`} />)}</span>
                </button>
              );
            })}
          </div>
          <div className="legend" aria-label="Coverage map legend"><span><i className="cell cell-not_started" /> To do</span><span><i className="cell cell-learning" /> In progress</span><span><i className="cell cell-covered" /> Done</span></div>
        </section>

        <section className="toolbar" aria-label="Objective controls">
          <label className="search-box"><span className="sr-only">Search objectives</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search objectives" /></label>
          <div className="chip-row" role="group" aria-label="Filter objectives">
            {([[
              "all", "All"
            ], ["not_started", "To do"], ["learning", "In progress"], ["covered", "Done"], ["priority", "★ High-yield"]] as const).map(([value, label]) => (
              <button key={value} className={filter === value ? "chip active" : "chip"} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>
            ))}
          </div>
          <div className="toolbar-actions">
            <button className="text-action" onClick={() => setExpanded((current) => { const next = new Set(current); for (const section of activeCatalog.sections) next.delete(sectionKey(rotation, section.num)); return next; })}>Collapse all</button>
            <button className="text-action" onClick={() => setExpanded((current) => { const next = new Set(current); for (const section of activeCatalog.sections) next.add(sectionKey(rotation, section.num)); return next; })}>Expand all</button>
          </div>
        </section>

        <section className="sections-list" aria-label={`${activeCatalog.name} objectives`}>
          {activeCatalog.sections.map((section) => {
            const sectionItems = allObjectives.filter((item) => item.sectionNum === section.num);
            const visibleItems = sectionItems.filter(matches);
            if (visibleItems.length === 0 && (filter !== "all" || normalizedQuery)) return null;
            const done = sectionItems.filter((item) => getStatus(item.id) === "covered").length;
            const active = sectionItems.filter((item) => getStatus(item.id) === "learning").length;
            const isOpen = expanded.has(sectionKey(rotation, section.num)) || Boolean(normalizedQuery) || filter !== "all";
            return (
              <article className="objective-section" id={`section-${section.num}`} key={section.num}>
                <button className="section-header" onClick={() => toggleSection(section.num)} aria-expanded={isOpen}>
                  <span className="section-number">{section.num}</span>
                  <span className="section-heading"><strong>{section.title}</strong><small>{section.blurb}</small><span className="section-bar" aria-hidden="true"><i className="bar-done" style={{ width: `${(done / sectionItems.length) * 100}%` }} /><i className="bar-active" style={{ width: `${(active / sectionItems.length) * 100}%` }} /></span></span>
                  <span className="section-tally">{done}/{sectionItems.length}</span>
                  <span className={isOpen ? "caret open" : "caret"}>▾</span>
                </button>
                {isOpen && (
                  <div className="section-body">
                    {section.groups.map((group) => {
                      const groupItems = group.items.map((item) => allObjectives.find((flat) => flat.id === item.id)).filter((item): item is FlatObjective => Boolean(item)).filter(matches);
                      if (!groupItems.length) return null;
                      return (
                        <div className="group" key={group.title}>
                          <h3>{group.title}</h3>
                          <div className="objective-list">
                            {groupItems.map((item) => {
                              const status = getStatus(item.id);
                              const note = progressMap.get(item.id)?.note ?? "";
                              return (
                                <div className={`objective-row row-${status}`} key={item.id}>
                                  <button className="objective-cycle" onClick={() => cycleStatus(item)} aria-label={`${item.text}. ${STATUS_LABEL[status]}. Tap to mark ${STATUS_LABEL[STATUS_ORDER[(STATUS_ORDER.indexOf(status) + 1) % STATUS_ORDER.length] ?? "not_started"]}.`}>
                                    <span className="status-glyph" aria-hidden="true">{STATUS_GLYPH[status]}</span>
                                    <span className="objective-text">{item.priority && <b className="star" aria-label="High-yield">★</b>}{item.text}</span>
                                  </button>
                                  <button className={note ? "note-button has-note" : "note-button"} onClick={() => noteOpen === item.id ? setNoteOpen(null) : openNote(item)} aria-expanded={noteOpen === item.id}>{note ? "Note" : "+ Note"}</button>
                                  {note && noteOpen !== item.id && <p className="saved-note">{note}</p>}
                                  {noteOpen === item.id && (
                                    <div className="note-editor">
                                      <label htmlFor={`note-${item.id}`}>Study note</label>
                                      <textarea {...FIELDS.saveObjectiveNote.note} id={`note-${item.id}`} value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} rows={3} placeholder="Add a reminder, weak point, or resource…" />
                                      <div><button className="solid-button" disabled={noteMutation.isPending} onClick={() => noteMutation.mutate({ objective_id: item.id, note: noteDraft })}>Save note</button><button className="text-action" onClick={() => setNoteOpen(null)}>Cancel</button></div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
          {activeCatalog.sections.every((section) => allObjectives.filter((item) => item.sectionNum === section.num).filter(matches).length === 0) && <div className="empty"><p>No objectives match this view.</p><button className="text-action" onClick={() => { setFilter("all"); setQuery(""); }}>Clear filters</button></div>}
        </section>

        <section className="transfer-panel" aria-labelledby="transfer-heading">
          <div><h2 id="transfer-heading">Move your progress</h2><p>Use the same JSON file as the original Clerkship Objective Tracker.</p></div>
          <div className="transfer-actions">
            <button className="outline-button" onClick={exportProgress}>Export</button>
            <button className="outline-button" onClick={() => fileInputRef.current?.click()} disabled={replaceMutation.isPending}>Import</button>
            <input ref={fileInputRef} className="sr-only" type="file" accept="application/json,.json" onChange={importProgress} />
            <button className={resetArmed ? "outline-button danger armed" : "outline-button danger"} onClick={resetProgress} disabled={replaceMutation.isPending}>{resetArmed ? "Confirm reset" : "Reset progress"}</button>
            {resetArmed && <button className="text-action" onClick={() => setResetArmed(false)}>Cancel</button>}
          </div>
          {transferMessage && <div className="transfer-message" role="status"><span>{transferMessage}</span>{undoSnapshot && <button className="text-action" onClick={undoImport} disabled={replaceMutation.isPending}>Undo</button>}</div>}
        </section>

        <footer><p>Tap an objective to move it: to do → in progress → done. Progress saves automatically.</p><a href="https://clerkships.madalfad.me" target="_blank" rel="noreferrer">Open original tracker</a></footer>
      </main>
    </div>
  );
}
