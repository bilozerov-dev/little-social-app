import { varchar } from "drizzle-orm/pg-core";

export const objectKeyFactory = () =>
  varchar({ length: 1024 }).notNull().unique();
