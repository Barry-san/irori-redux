import {
  pgTable,
  integer,
  varchar,
  boolean,
  timestamp,
  text,
} from "drizzle-orm/pg-core";

export const userTable = pgTable("user", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  email: varchar({ length: 255 }).notNull().unique(),
  username: varchar({ length: 50 }).notNull(),
  isVerified: boolean().default(false),
  profileImage: varchar(),
  passwordHash: varchar().notNull(),
  createdAt: timestamp().defaultNow(),
});

export const postTable = pgTable("post", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  authorName: varchar({ length: 50 }),
  authorId: integer().references(() => userTable.id),
  coverImage: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow(),
});

export const draftTable = pgTable("draft", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 225 }).notNull(),
  authorName: varchar({ length: 50 }),
  authorId: integer().references(() => userTable.id),
  updatedAt: timestamp().defaultNow(),
  content: text(),
});

export const commentTable = pgTable("comment", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  authorId: integer().references(() => userTable.id),
  postId: integer().references(() => postTable.id),
  content: varchar({ length: 400 }),
  createdAt: timestamp().defaultNow(),
});
