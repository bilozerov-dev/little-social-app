import { sql } from "drizzle-orm";
import { bigint } from "drizzle-orm/pg-core";

export const idFormatFactory = () => bigint({ mode: "bigint" });

export const idFactory = () =>
  idFormatFactory()
    .primaryKey()
    .default(sql`next_id()`);
