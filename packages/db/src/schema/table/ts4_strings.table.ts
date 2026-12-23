import { pgTable, varchar } from "drizzle-orm/pg-core";
import { sha256Factory } from "../column/sha256.column";

export const ts4Strings = pgTable("ts4_strings", {
  locale: varchar({ length: 64 }),
  sha256: sha256Factory(),
  
});
