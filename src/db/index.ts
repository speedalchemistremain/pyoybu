// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineRelations } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.ts";

const relations = defineRelations(schema, (r) => ({}));

const client = postgres(process.env.DATABASE_URL, {
	prepare: false,
});

export const db = drizzle({ client, relations });

export * from "./schema.ts";
