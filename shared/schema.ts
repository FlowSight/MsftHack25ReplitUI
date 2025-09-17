import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Chat and Academic Data Types
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  sender: text("sender").notNull(), // 'user' | 'agent'
  content: text("content").notNull(),
  messageType: text("message_type").notNull(), // 'topics' | 'qa' | 'study_plan' | 'general'
  metadata: json("metadata"), // for storing class, chapter, etc.
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;

// Academic Structure Types
export const academicClassSchema = z.object({
  id: z.string(),
  name: z.string(),
  grade: z.number(),
  subjects: z.array(z.object({
    id: z.string(),
    name: z.string(),
    chapters: z.array(z.object({
      id: z.string(),
      name: z.string(),
      description: z.string().optional(),
    })),
  })),
});

export type AcademicClass = z.infer<typeof academicClassSchema>;

// Feature modes
export const featureModeSchema = z.enum(["topics", "qa", "study_plan"]);
export type FeatureMode = z.infer<typeof featureModeSchema>;

// Chat session state
export const chatSessionSchema = z.object({
  selectedClass: z.string().optional(),
  selectedSubject: z.string().optional(),
  selectedChapter: z.string().optional(),
  currentMode: featureModeSchema,
});

export type ChatSession = z.infer<typeof chatSessionSchema>;
