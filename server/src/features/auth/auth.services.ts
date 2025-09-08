// import type { User } from "shared/dist";
import * as Jose from "jose";
import { hashSync, compareSync } from "bcryptjs";
import authRepo from "./auth.repo";
import { HTTPException } from "hono/http-exception";
import { ENV } from "server/ENV";

type CreateUserData = {
  email: string;
  username: string;
  passwordHash: string;
  profileImage?: string;
};

type Providers = "GOOGLE" | "APPLE";

type LoginData = {
  email: string;
  password: string;
};

async function createUser(data: CreateUserData) {
  try {
    data.email = data.email.toLowerCase();
    const user = await authRepo.createUser(data);
    return user;
  } catch (e) {
    console.log(e);
    throw new HTTPException(400, {
      message: "email already in use",
      cause: e,
    });
  }
}

async function login(data: LoginData) {
  data.email = data.email.toLowerCase();
  const user = await authRepo.getUserByEmail(data.email);

  if (!user || !compareSync(data.password, user.passwordHash)) {
    throw new HTTPException(400, { message: "incorrect email or password" });
  }

  const accessToken = await new Jose.EncryptJWT({
    username: user.username,
    userId: user.id,
  })
    .setProtectedHeader({ alg: "dir", enc: "A128CBC-HS256" })
    .setIssuedAt()
    .setIssuer(ENV.JWT_ISSUER_NAME)
    .setExpirationTime("1h")
    .encrypt(Jose.base64url.decode(ENV.JWT_SECRET));

  const refreshToken = await new Jose.EncryptJWT({
    username: user?.username,
    userId: user.id,
  })

    .setProtectedHeader({ alg: "dir", enc: "A128CBC-HS256" })
    .setIssuedAt()
    .setIssuer(ENV.JWT_ISSUER_NAME)
    .setExpirationTime("14d")
    .encrypt(Jose.base64url.decode(ENV.JWT_SECRET));

  return {
    id: user.id,
    username: user.username,
    accessToken,
    refreshToken,
  };
}

function hashPassword(password: string) {
  const hash = hashSync(password);
  return hash;
}

export default { hashPassword, createUser, login };

declare function loginWithProvider(provider: Providers): string;
