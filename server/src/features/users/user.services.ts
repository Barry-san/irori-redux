import type { Optional, User } from "shared/dist";
import userRepo from "./user.repo";

type UpdateUserData = Optional<{
  username: string;
  profileImage: string;
  isVerified: boolean;
}>;

declare function updateUser(userId: string, userData: UpdateUserData): User;
function getUser(userId: number) {
  return userRepo.getUser(userId);
}

export default { getUser };
