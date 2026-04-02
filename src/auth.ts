import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { openAPI } from "better-auth/plugins";
import { db } from "./database/client";
import { organization } from "better-auth/plugins";
import { ac, owner, admin, member} from "./permission";
import {z} from "zod";

export const auth = betterAuth({
  basePath: "/auth",
  trustedOrigins: ["http://localhost:5173"],
  plugins: [
    openAPI(),
    organization({
      ac,
      dynamicAccessControl: {
        enabled: true,
      },
      roles: {
        owner,
        admin,
        member,
      },
      // allowUserToCreateOrganization: async (user) => {
      //   return user.email === "iceesar@live.com";
      // },
      teams: {
        enabled: true,
        maximumTeams: 10,
        allowRemovingAllTeams: false,
      },
      // async sendInvitationEmail(data) {
      //   const inviteLink = `http://localhost:3333/accept-invitation/${data.id}`;
      //   await sendInvitationEmailAction({
      //     email: data.email,
      //     invitedByUsername: data.inviter.user.name,
      //     invitedByEmail: data.inviter.user.email,
      //     orgName: data.organization.name,
      //     inviteLink,
      //   });
      // },
    }),
  ],
  database: drizzleAdapter(db, {
    provider: "pg",
    usePlural: true,
  }),
  advanced: {
    database: {
      generateId: false,
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    password: {
      hash: (password: string) => Bun.password.hash(password),
      verify: ({ password, hash }: { password: string; hash: string }) =>
        Bun.password.verify(password, hash),
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
});
