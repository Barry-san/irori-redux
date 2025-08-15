import { db } from "@server/db";
import { userTable } from "@server/db/schema";
import { eq } from "drizzle-orm";
import type { Optional } from "shared/dist";

type CreateUserType = {
  username: string;
  email: string;
  passwordHash: string;
  profileImage?: string;
};

async function createUser(data: CreateUserType) {
  const user = await db
    .insert(userTable)
    .values(data)
    .returning({
      id: userTable.id,
      email: userTable.email,
      createdAt: userTable.createdAt,
      profileImage: userTable.profileImage,
    });
  return user;
}

function getUserById(uid: number) {
  const user = db.query.userTable.findFirst({
    where: eq(userTable.id, uid),
  });
  return user;
}

function getUserByEmail(email: string) {
  const user = db.query.userTable.findFirst({
    where: eq(userTable.email, email),
  });
  return user;
}

function updateUser(uid: number, data: Optional<CreateUserType>) {
  return db.update(userTable);
}

export default { createUser, getUserByEmail, getUserById };
