import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const objectiveProgress = sqliteTable("objective_progress", {
  objectiveId: text("objective_id").primaryKey(),
  status: text("status", { enum: ["not_started", "learning", "covered"] })
    .notNull()
    .default("not_started"),
  note: text("note").notNull().default(""),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const studySettings = sqliteTable("study_settings", {
  id: integer("id").primaryKey(),
  rotation: text("rotation", { enum: ["im", "pediatrics", "psychiatry"] })
    .notNull()
    .default("im"),
  targetDate: text("target_date").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
