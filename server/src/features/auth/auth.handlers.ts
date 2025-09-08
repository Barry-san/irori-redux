import { validator } from "hono/validator";

import { Hono } from "hono";
import { setCookie } from "hono/cookie";
import authService from "./auth.services";
import { loginSchema, signupSchema } from "@server/schema/authSchema";
import { StatusCodes } from "http-status-codes";
import { githubAuth } from "@hono/oauth-providers/github";
import { ENV } from "server/ENV";

export const authRoute = new Hono()
  .basePath("/auth")
  .post(
    "/signup",
    validator("json", (values) => {
      const parsedValues = signupSchema.parse(values);
      return parsedValues;
    }),
    async (c) => {
      const { email, username, password } = c.req.valid("json");
      const passwordHash = authService.hashPassword(password);
      const newUser = await authService.createUser({
        email,
        passwordHash,
        username,
      });
      const response = { data: newUser[0] };
      return c.json(response, { status: StatusCodes.OK });
    },
  )

  .post(
    "/login",
    validator("json", (values) => {
      const parsedValues = loginSchema.parse(values);
      return parsedValues;
    }),
    async (c) => {
      const { email, password } = c.req.valid("json");
      const response = await authService.login({ email, password });
      setCookie(c, "accessToken", response.accessToken);
      setCookie(c, "refreshToken", response.refreshToken, { httpOnly: true });
      return c.json(
        {
          data: {
            ...response,
            refreshToken: undefined,
            accessToken: undefined,
          },
        },
        { status: StatusCodes.OK },
      );
    },
  )
  .get("/logout", async (c) => {
    setCookie(c, "accessToken", "");
    setCookie(c, "refreshToken", "");
    // c.set("user", undefined);
    return c.json({
      data: {
        id: Math.round(Math.random()) + 1,
        message: "User Logged out",
      },
    });
  })

  .get(
    "/github",
    githubAuth({
      client_id: ENV.GITHUB_CLIENT_ID,
      client_secret: ENV.GITHUB_SECRET_KEY,
      scope: ["user"],
      redirect_uri: "http://localhost:3000/api/v1/auth/github",
    }),
    (c) => {
      const token = c.get("token");
      const grantedScopes = c.get("granted-scopes");
      const user = c.get("user-github");

      console.log(user);

      return c.json({
        token,
        grantedScopes,
        user,
      });
    },
  );

type authType = typeof authRoute;

declare const l: authType;
