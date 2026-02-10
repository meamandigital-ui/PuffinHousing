import { db } from "./db";
import {
  properties,
  inquiries,
  type Property,
  type InsertProperty,
  type Inquiry,
  type InsertInquiry
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProperties(filters?: { type?: string; status?: string; purpose?: string; location?: string }): Promise<Property[]>;
  getProperty(id: number): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

export class DatabaseStorage implements IStorage {
  async getProperties(filters?: { type?: string; status?: string; purpose?: string; location?: string }): Promise<Property[]> {
    let query = db.select().from(properties);
    
    // Simple in-memory filtering logic for now if ORM filtering gets complex with optional params, 
    // or build dynamic query. Drizzle query builder is nice.
    const conditions = [];
    if (filters) {
      if (filters.type) conditions.push(eq(properties.type, filters.type));
      if (filters.status) conditions.push(eq(properties.status, filters.status));
      if (filters.purpose) conditions.push(eq(properties.purpose, filters.purpose));
      if (filters.location) conditions.push(eq(properties.location, filters.location));
    }
    
    // If we had conditions we would use .where(and(...conditions))
    // For simplicity with this potential mix, let's just fetch all and filter or basic exact match implementation
    // Ideally use dynamic where construction.
    
    // For the MVP, I'll fetch all and filter in memory if the dataset is small, 
    // or implement basic exact matching.
    const allProps = await query;
    return allProps.filter(p => {
      if (filters?.type && p.type !== filters.type) return false;
      if (filters?.status && p.status !== filters.status) return false;
      if (filters?.purpose && p.purpose !== filters.purpose) return false;
      // Location fuzzy match?
      if (filters?.location && !p.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      return true;
    });
  }

  async getProperty(id: number): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    return property;
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const [property] = await db.insert(properties).values(insertProperty).returning();
    return property;
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }
}

export const storage = new DatabaseStorage();
