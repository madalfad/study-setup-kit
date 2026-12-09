import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq, inArray } from "drizzle-orm";
import * as schema from "./schema";

const statusSchema = z.enum(["not_started", "learning", "covered"]);
const rotationSchema = z.enum(["im", "pediatrics", "psychiatry"]);
const stateResponse = z.object({
  progress: z.array(
    z.object({
      objective_id: z.string(),
      status: statusSchema,
      note: z.string(),
      updated_at: z.string(),
    }),
  ),
  owner_required: z.boolean(),
  target_date: z.string().nullable(),
  target_dates: z.object({
    im: z.string().nullable(),
    pediatrics: z.string().nullable(),
    psychiatry: z.string().nullable(),
  }),
});
const okResponse = z.object({ ok: z.literal(true) });
const replaceStatusesResponse = z.object({ ok: z.literal(true), applied: z.number().int().nonnegative() });

function requireOwner(ctx: { viewer?: { isOwner: boolean } }) {
  if (ctx.viewer?.isOwner !== true) {
    throw new Error("This tracker holds personal study progress and is only available to its owner.");
  }
}

export const Actions = {
  getStudyState: defineAction({
    description: "Read all objective progress, notes, and per-rotation exam target dates.",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx): Promise<z.infer<typeof stateResponse>> {
      if (ctx.viewer?.isOwner !== true) {
        return {
          progress: [],
          owner_required: true,
          target_date: null,
          target_dates: { im: null, pediatrics: null, psychiatry: null },
        };
      }
      const db = ctx.db<typeof schema>();
      const [progress, settings] = await Promise.all([
        db.select().from(schema.objectiveProgress),
        db.select().from(schema.studySettings),
      ]);
      const targetDates: { im: string | null; pediatrics: string | null; psychiatry: string | null } = { im: null, pediatrics: null, psychiatry: null };
      for (const row of settings) targetDates[row.rotation] = row.targetDate;
      return {
        owner_required: false,
        progress: progress.map((row) => ({
          objective_id: row.objectiveId,
          status: row.status,
          note: row.note,
          updated_at: row.updatedAt.toISOString(),
        })),
        target_date: targetDates.im,
        target_dates: targetDates,
      };
    },
  }),

  setObjectiveStatus: defineAction({
    description: "Set one objective's status to not started, in progress, or covered.",
    request: z.object({
      objective_id: z.string().min(1).max(80),
      status: statusSchema,
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const now = new Date();
      await db
        .insert(schema.objectiveProgress)
        .values({ objectiveId: args.objective_id, status: args.status, updatedAt: now })
        .onConflictDoUpdate({
          target: schema.objectiveProgress.objectiveId,
          set: { status: args.status, updatedAt: now },
        });
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  saveObjectiveNote: defineAction({
    description: "Save or clear the study note attached to one objective.",
    request: z.object({
      objective_id: z.string().min(1).max(80),
      note: z.string().max(1200),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const now = new Date();
      await db
        .insert(schema.objectiveProgress)
        .values({ objectiveId: args.objective_id, note: args.note, updatedAt: now })
        .onConflictDoUpdate({
          target: schema.objectiveProgress.objectiveId,
          set: { note: args.note, updatedAt: now },
        });
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  setTargetDate: defineAction({
    description: "Set the exam target date for one rotation (im, pediatrics, or psychiatry).",
    request: z.object({
      target_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      rotation: rotationSchema.optional(),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const now = new Date();
      const rotation = args.rotation ?? "im";
      const existing = await db
        .select()
        .from(schema.studySettings)
        .where(eq(schema.studySettings.rotation, rotation))
        .limit(1);
      const row = existing[0];
      if (row) {
        await db
          .update(schema.studySettings)
          .set({ targetDate: args.target_date, updatedAt: now })
          .where(eq(schema.studySettings.id, row.id));
      } else {
        await db
          .insert(schema.studySettings)
          .values({ rotation, targetDate: args.target_date, updatedAt: now });
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  replaceObjectiveStatuses: defineAction({
    description: "Replace objective statuses within a scope, used by import, undo, and reset.",
    request: z.object({
      statuses: z.array(z.object({ objective_id: z.string().min(1).max(80), status: z.enum(["learning", "covered"]) })).max(1000),
      scope_objective_ids: z.array(z.string().min(1).max(80)).max(1000).optional(),
    }),
    response: replaceStatusesResponse,
    async handler(ctx, args): Promise<z.infer<typeof replaceStatusesResponse>> {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const now = new Date();
      const scope = args.scope_objective_ids;
      const existing = scope
        ? await db
            .select({ objectiveId: schema.objectiveProgress.objectiveId })
            .from(schema.objectiveProgress)
            .where(inArray(schema.objectiveProgress.objectiveId, scope))
        : await db.select({ objectiveId: schema.objectiveProgress.objectiveId }).from(schema.objectiveProgress);

      for (const row of existing) {
        await db
          .update(schema.objectiveProgress)
          .set({ status: "not_started", updatedAt: now })
          .where(eq(schema.objectiveProgress.objectiveId, row.objectiveId));
      }

      for (const entry of args.statuses) {
        await db
          .insert(schema.objectiveProgress)
          .values({ objectiveId: entry.objective_id, status: entry.status, updatedAt: now })
          .onConflictDoUpdate({
            target: schema.objectiveProgress.objectiveId,
            set: { status: entry.status, updatedAt: now },
          });
      }

      ctx.invalidateQueries();
      return { ok: true, applied: args.statuses.length };
    },
  }),
} satisfies ActionsModule;

export type Actions = typeof Actions;
