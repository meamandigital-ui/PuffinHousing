import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // Apartment, Villa, Plot, Commercial
  status: text("status").notNull(), // Ready to Move, Under Construction
  purpose: text("purpose").notNull(), // Investment, Self-Use
  price: integer("price").notNull(), // Numeric value for sorting (e.g., in Lakhs)
  priceDisplay: text("price_display").notNull(), // Formatted string (e.g. "1.5 Cr")
  location: text("location").notNull(),
  image: text("image").notNull(),
  bedrooms: integer("bedrooms"), // Optional for plots/commercial
  bathrooms: integer("bathrooms"),
  area: text("area").notNull(), // e.g. "1200 sqft"
  features: text("features").array(), // e.g. ["Pool", "Gym", "Parking"]
  isFeatured: boolean("is_featured").default(false),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  message: text("message").notNull(),
  propertyId: integer("property_id"), // Optional link to specific property
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPropertySchema = createInsertSchema(properties).omit({ id: true });
export const insertInquirySchema = createInsertSchema(inquiries).omit({ id: true, createdAt: true });

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
