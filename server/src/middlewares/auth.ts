import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";
import { getCookie, setCookie } from "hono/cookie";
import * as Jose from "jose";
import { ENV } from "server/ENV";
import { JWTExpired } from "jose/errors";

export const isAuthenticated = createMiddleware<{
  Variables: {
    user: { username: string; userId: number };
  };
}>(async (c, next) => {
  const accessToken = getCookie(c, "accessToken");
  const refreshToken = getCookie(c, "refreshToken");

  console.log("access token: ", accessToken);
  console.log("refresh token: ", refreshToken);

  if (!accessToken || !refreshToken) {
    throw new HTTPException(StatusCodes.UNAUTHORIZED, {
      message: "please log in to continue",
    });
  }

  try {
    const user = await Jose.jwtDecrypt(
      accessToken,
      Jose.base64url.decode(ENV.JWT_SECRET),
    );
    console.log(user);
    c.set("user", {
      userId: user.payload.userId as number,
      username: user.payload.username as string,
    });
    // c.req.addValidatedData("", user);
    await next();
  } catch (e) {
    if (e instanceof JWTExpired) {
      const decryptedToken = await Jose.jwtDecrypt(
        refreshToken,
        Jose.base64url.decode(ENV.JWT_SECRET),
      ).catch(() => {
        throw new HTTPException(StatusCodes.UNAUTHORIZED, {
          message: "please log in to continue",
        });
      });

      const accessToken = await new Jose.EncryptJWT({
        username: decryptedToken.payload.username as string,
        userId: decryptedToken.payload.userId as number,
      })
        .setProtectedHeader({ alg: "dir", enc: "A128CBC-HS256" })
        .setIssuer(ENV.JWT_ISSUER_NAME)
        .setExpirationTime("1h")
        .encrypt(Jose.base64url.decode(ENV.JWT_SECRET));

      setCookie(c, "accessToken", accessToken);
      c.set("user", {
        username: decryptedToken.payload.username as string,
        userId: decryptedToken.payload.userId as number,
      });
      return next();
    }
    throw new HTTPException(StatusCodes.UNAUTHORIZED, {
      message: "please authenticate to continue",
    });
  }
});
