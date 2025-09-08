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
  subtitle: varchar({ length: 400 }),
  authorId: integer().references(() => userTable.id, { onDelete: "cascade" }),
  coverImage: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow(),
});

export const draftTable = pgTable("draft", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 225 }).notNull(),
  subtitle: varchar({ length: 400 }),
  authorId: integer().references(() => userTable.id, { onDelete: "cascade" }),
  updatedAt: timestamp().defaultNow(),
  content: text(),
  coverImage: text(),
});

export const commentTable = pgTable("comment", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  authorId: integer().references(() => userTable.id, { onDelete: "cascade" }),
  postId: integer().references(() => postTable.id, { onDelete: "cascade" }),
  content: varchar({ length: 400 }),
  createdAt: timestamp().defaultNow(),
});

export const FollowTable = pgTable("follow", {
  followerId: integer()
    .references(() => userTable.id, { onDelete: "cascade" })
    .notNull(),
  following: integer()
    .references(() => userTable.id, { onDelete: "cascade" })
    .notNull(),
});
