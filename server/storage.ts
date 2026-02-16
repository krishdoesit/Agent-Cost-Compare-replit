import { db } from "./db";
import {
  leads,
  type CreateLeadRequest,
  type LeadResponse
} from "@shared/schema";

export interface IStorage {
  createLead(lead: CreateLeadRequest): Promise<LeadResponse>;
}

export class DatabaseStorage implements IStorage {
  async createLead(lead: CreateLeadRequest): Promise<LeadResponse> {
    const [newLead] = await db.insert(leads).values(lead).returning();
    return newLead;
  }
}

export const storage = new DatabaseStorage();
