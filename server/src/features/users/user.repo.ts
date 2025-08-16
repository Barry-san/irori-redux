import { db } from "@server/db";
import { userTable } from "@server/db/schema";
import { eq } from "drizzle-orm";

function getUser(userId: number) {
  const user = db.query.userTable.findFirst({
    where: eq(userTable.id, userId),
    columns: {
      id: true,
      username: true,
      createdAt: true,
      profileImage: true,
    },
  });
  return user;
}

function updateUser(
  uid: number,
  userdata: { username?: string; profileImage?: string },
) {
  const user = db
    .update(userTable)
    .set(userdata)
    .where(eq(userTable.id, uid))
    .returning({
      id: userTable.id,
      username: userTable.username,
      profileImage: userTable.profileImage,
    });

  return user;
}

export default { getUser, updateUser };
