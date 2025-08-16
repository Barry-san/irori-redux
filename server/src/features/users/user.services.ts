import type { Optional, User } from "shared/dist";
import userRepo from "./user.repo";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";
import { ERROR_MESSAGES } from "@server/constants";

type UpdateUserData = Optional<{
  username?: string;
  profileImage?: string;
  // isVerified: boolean;
}>;

async function updateUser(userId: number, userData: UpdateUserData) {
  const user = await userRepo.updateUser(userId, userData);
  return user;
}
async function getUser(userId: number) {
  const user = await userRepo.getUser(userId);

  if (!user) {
    throw new HTTPException(StatusCodes.NOT_FOUND, {
      message: ERROR_MESSAGES.NOT_FOUND,
    });
  }

  return user;
}

export default { getUser, updateUser };
