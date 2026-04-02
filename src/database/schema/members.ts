import { pgTable, text, timestamp, uuid, } from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";
import { users } from "./users";
import { organizations } from "./organizations";

export const members = pgTable("members", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => randomUUIDv7()),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});