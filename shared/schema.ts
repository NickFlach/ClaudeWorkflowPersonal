import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  plan: text("plan").notNull().default("free"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const agents = pgTable("agents", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // coordinator, coder, researcher, tester, analyst, security, devops
  status: text("status").notNull().default("idle"), // idle, active, busy, error
  capabilities: jsonb("capabilities").$type<string[]>().notNull().default([]),
  personality: jsonb("personality").$type<Record<string, any>>().notNull().default({}),
  resources: jsonb("resources").$type<{ memory: number; compute: string }>().notNull().default({ memory: 1024, compute: "medium" }),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const swarms = pgTable("swarms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  topology: text("topology").notNull().default("hierarchical"), // hierarchical, mesh, ring, star
  status: text("status").notNull().default("inactive"), // inactive, active, completed, error
  queenAgentId: integer("queen_agent_id").references(() => agents.id),
  agentIds: jsonb("agent_ids").$type<number[]>().notNull().default([]),
  configuration: jsonb("configuration").$type<Record<string, any>>().notNull().default({}),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // coding, testing, research, analysis, security, deployment
  status: text("status").notNull().default("pending"), // pending, in_progress, completed, failed
  priority: text("priority").notNull().default("medium"), // low, medium, high, critical
  progress: integer("progress").notNull().default(0), // 0-100
  assignedAgentId: integer("assigned_agent_id").references(() => agents.id),
  swarmId: integer("swarm_id").references(() => swarms.id),
  requirements: jsonb("requirements").$type<string[]>().notNull().default([]),
  results: jsonb("results").$type<Record<string, any>>().notNull().default({}),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  template: text("template"), // fullstack-web, microservices, ai-ml, mobile-app
  repository: text("repository"),
  status: text("status").notNull().default("planning"), // planning, development, testing, deployment, completed
  swarmId: integer("swarm_id").references(() => swarms.id),
  configuration: jsonb("configuration").$type<Record<string, any>>().notNull().default({}),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const memories = pgTable("memories", {
  id: serial("id").primaryKey(),
  key: text("key").notNull(),
  value: jsonb("value").$type<any>().notNull(),
  namespace: text("namespace").notNull().default("default"),
  type: text("type").notNull().default("data"), // data, pattern, knowledge, context
  expiry: timestamp("expiry"),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const neuralModels = pgTable("neural_models", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // cognitive, coordination, optimization, prediction
  modelData: jsonb("model_data").$type<Record<string, any>>().notNull(),
  accuracy: integer("accuracy").notNull().default(0), // 0-100
  trainingEpochs: integer("training_epochs").notNull().default(0),
  isActive: boolean("is_active").notNull().default(false),
  userId: integer("user_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const collaborations = pgTable("collaborations", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").references(() => projects.id).notNull(),
  userId: integer("user_id").references(() => users.id).notNull(),
  role: text("role").notNull().default("member"), // owner, admin, member, viewer
  isActive: boolean("is_active").notNull().default(true),
  lastActivity: timestamp("last_activity").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertAgentSchema = createInsertSchema(agents).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSwarmSchema = createInsertSchema(swarms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMemorySchema = createInsertSchema(memories).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertNeuralModelSchema = createInsertSchema(neuralModels).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCollaborationSchema = createInsertSchema(collaborations).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Agent = typeof agents.$inferSelect;
export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Swarm = typeof swarms.$inferSelect;
export type InsertSwarm = z.infer<typeof insertSwarmSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Memory = typeof memories.$inferSelect;
export type InsertMemory = z.infer<typeof insertMemorySchema>;
export type NeuralModel = typeof neuralModels.$inferSelect;
export type InsertNeuralModel = z.infer<typeof insertNeuralModelSchema>;
export type Collaboration = typeof collaborations.$inferSelect;
export type InsertCollaboration = z.infer<typeof insertCollaborationSchema>;
