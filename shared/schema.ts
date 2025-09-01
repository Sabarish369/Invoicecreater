import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

// Invoice line item schema
export const lineItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Description is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  rate: z.number().min(0, "Rate must be positive"),
  amount: z.number(),
});

// Main invoice schema
export const invoiceSchema = z.object({
  // Your information
  fromName: z.string().min(1, "Business/Your name is required"),
  fromEmail: z.string().email("Please enter a valid email address"),
  fromAddress: z.string().optional(),
  
  // Client information
  clientName: z.string().min(1, "Client name is required"),
  clientEmail: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  clientAddress: z.string().optional(),
  
  // Invoice details
  number: z.string().min(1, "Invoice number is required"),
  issueDate: z.string().min(1, "Issue date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  
  // Line items and totals
  lineItems: z.array(lineItemSchema).min(1, "At least one line item is required"),
  taxRate: z.number().min(0).max(100),
  taxAmount: z.number(),
  subtotal: z.number(),
  total: z.number(),
  
  // Optional notes
  notes: z.string().optional(),
});

export type LineItem = z.infer<typeof lineItemSchema>;
export type Invoice = z.infer<typeof invoiceSchema>;
export type InsertInvoice = z.infer<typeof invoiceSchema>;

// Users table remains for potential future use
import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
