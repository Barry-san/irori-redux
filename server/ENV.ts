export const ENV = {
  DATABASE_URL: process.env.DATABASE_URL as string,
  JWT_SECRET: process.env.JWT_SECRET as string,
  JWT_ISSUER_NAME: process.env.JWT_ISSUER_NAME as string,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID as string,
  GOOGLE_API_KEY: process.env.GOOGLE_OAUTH_KEY as string,

  GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID as string,
  GITHUB_SECRET_KEY: process.env.GITHUB_SECRET_KEY as string,
  R2_CLIENT_ID: process.env.R2_CLIENT_ID as string,
  R2_PUBLIC_URL: process.env.R2_PUBLIC_URL as string,
  ACCESS_KEY_ID: process.env.ACCESS_KEY_ID as string,
  SECRET_ACCESS_KEY: process.env.SECRET_ACCESS_KEY as string,
};
