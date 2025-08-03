import {
  users,
  type User,
  type UpsertUser,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserCredits(id: string, penoraCredits?: string, imagegeneCredits?: string): Promise<User | undefined>;
  // Other operations
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    try {
      // First try to find existing user by email or id
      let existingUser = null;
      if (userData.email) {
        [existingUser] = await db.select().from(users).where(eq(users.email, userData.email));
      }
      if (!existingUser && userData.id) {
        [existingUser] = await db.select().from(users).where(eq(users.id, userData.id));
      }

      if (existingUser) {
        // Update existing user
        const [updatedUser] = await db
          .update(users)
          .set({
            ...userData,
            updatedAt: new Date(),
            lastLoginAt: new Date(),
          })
          .where(eq(users.id, existingUser.id))
          .returning();
        return updatedUser;
      } else {
        // Create new user with default credits
        const [newUser] = await db
          .insert(users)
          .values({
            ...userData,
            penoraCredits: '100',
            imagegeneCredits: '50',
            totalCreditsUsed: '0',
            lastLoginAt: new Date(),
          })
          .returning();
        return newUser;
      }
    } catch (error) {
      console.error('Error in upsertUser:', error);
      throw error;
    }
  }

  async updateUserCredits(id: string, penoraCredits?: string, imagegeneCredits?: string): Promise<User | undefined> {
    const updateData: any = { updatedAt: new Date() };
    if (penoraCredits !== undefined) updateData.penoraCredits = penoraCredits;
    if (imagegeneCredits !== undefined) updateData.imagegeneCredits = imagegeneCredits;

    const [user] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Other operations
}

export const storage = new DatabaseStorage();
