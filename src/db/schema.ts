import { pgTable, uuid, text, timestamp, integer, pgEnum, vector } from "drizzle-orm/pg-core";

export const taskStatusEnum = pgEnum("task_status", ["todo", "doing", "done"]);
export const careerLogTypeEnum = pgEnum("career_log_type", ["win", "error", "meeting"]);

export const notes = pgTable("notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  title: text("title").notNull(),
  content: text("content"),
  description: text("description"),
  category: text("category"), // "Snippet Library", "Domain Knowledge", "Internal Tooling"
  tags: text("tags").array(),
  embedding: vector("embedding", { dimensions: 768 }), // Gemini embedding dimension
});

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  status: taskStatusEnum("status").default("todo").notNull(),
  priority: integer("priority").default(1),
  timeSpent: integer("time_spent").default(0), // in minutes
  createdAt: timestamp("created_at").defaultNow(),
  dueDate: timestamp("due_date"),
});

export const careerLogs = pgTable("career_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  date: timestamp("date").defaultNow().notNull(),
  type: careerLogTypeEnum("type").notNull(),
  details: text("details").notNull(),
  impactScore: integer("impact_score").default(0), // 1-10
});
