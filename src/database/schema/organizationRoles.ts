import { pgTable, text, timestamp, uuid, } from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";
import { organizations } from "./organizations";

export const organizationRoles = pgTable("organization_roles", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => randomUUIDv7()),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  permission: text("permission").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});