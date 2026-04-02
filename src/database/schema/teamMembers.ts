import { pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";
import { users } from "./users";
import { teams } from "./teams";

export const teamMembers = pgTable("team_members", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => randomUUIDv7()),
  teamId: uuid("team_id")
    .notNull()
    .references(() => teams.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});