import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements } from "better-auth/plugins/organization/access";

export const statement = {
  ...defaultStatements,
  project: ["create", "share", "update", "delete"],
  organization: ["create", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const member = ac.newRole({
  project: ["create", "update"],
});
export const admin = ac.newRole({
  project: ["create", "update"],
});
export const owner = ac.newRole({
  organization: ["update", "delete"],
  member: ["update", "delete"],
  invitation: ["create", "cancel"],
  team: ["create", "update", "delete"],
  project: ["create", "share", "update", "delete"],
});