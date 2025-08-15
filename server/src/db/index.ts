import { drizzle } from "drizzle-orm/node-postgres";
import { ENV } from "../../ENV";
import * as schema from "../db/schema";

export const db = drizzle(ENV.DATABASE_URL, { schema });
