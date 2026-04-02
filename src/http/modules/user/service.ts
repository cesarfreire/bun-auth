import type { auth } from "@/auth.ts";

export abstract class UserService {
    static async getUser(user: typeof auth.$Infer.Session.user) {
        return {
            success: true,
            user: user
        };
    }
}