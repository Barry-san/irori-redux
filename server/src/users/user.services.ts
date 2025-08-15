import type { Optional, User } from "shared/dist";

type UpdateUserData = Optional<{
  username: string;
  profileImage: string;
  isVerified: boolean;
}>;

declare function updateUser(userId: string, userData: UpdateUserData): User;
declare function getUser(userId: string): User;
