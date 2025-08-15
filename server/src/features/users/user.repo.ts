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
    },
  });
  return user;
}

export default { getUser };
