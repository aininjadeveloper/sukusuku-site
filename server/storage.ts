import {
  users,
  authTokens,
  type User,
  type UpsertUser,
  type AuthToken,
  type InsertAuthToken,
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<UpsertUser>): Promise<User | undefined>;
  updateUserCredits(id: string, penoraCredits?: number, imagegeneCredits?: number): Promise<User | undefined>;
  
  // Token operations
  createAuthToken(token: InsertAuthToken): Promise<AuthToken>;
  getAuthToken(token: string): Promise<AuthToken | undefined>;
  deleteAuthToken(token: string): Promise<void>;
  deleteUserTokens(userId: string, type?: string): Promise<void>;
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
            penoraCredits: 100,
            imagegeneCredits: 50,
            totalCreditsUsed: 0,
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

  async updateUserCredits(id: string, penoraCredits?: number, imagegeneCredits?: number): Promise<User | undefined> {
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

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async updateUser(id: string, updates: Partial<UpsertUser>): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  // Token operations
  async createAuthToken(tokenData: InsertAuthToken): Promise<AuthToken> {
    const [token] = await db.insert(authTokens).values(tokenData).returning();
    return token;
  }

  async getAuthToken(token: string): Promise<AuthToken | undefined> {
    const [tokenRecord] = await db.select().from(authTokens).where(eq(authTokens.token, token));
    return tokenRecord;
  }

  async deleteAuthToken(token: string): Promise<void> {
    await db.delete(authTokens).where(eq(authTokens.token, token));
  }

  async deleteUserTokens(userId: string, type?: string): Promise<void> {
    if (type) {
      await db.delete(authTokens).where(and(eq(authTokens.userId, userId), eq(authTokens.type, type)));
    } else {
      await db.delete(authTokens).where(eq(authTokens.userId, userId));
    }
  }
}

export const storage = new DatabaseStorage();
