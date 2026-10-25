import { sql } from "drizzle-orm";
import { timestamp } from "drizzle-orm/pg-core";

export const createdAtFactory = (timezone = true) =>
  timestamp({ withTimezone: timezone }).defaultNow().notNull();
export const updatedAtFactory = (timezone = true) =>
  timestamp({ withTimezone: timezone }).$onUpdate(() => sql`now()`);
export const deletedAtFactory = (timezone = true) =>
  timestamp({ withTimezone: timezone });

export const timestamps = {
  createdAtFactory,
  updatedAtFactory,
  deletedAtFactory,
};
