import {Elysia} from "elysia";
import {betterAuthPlugin} from "../../plugins/better-auth";
import {UserService} from "./service";
import {UserModel} from "@/http/modules/user/user-model.ts";

export const userRoutes = new Elysia({prefix: "/user"})
    .use(betterAuthPlugin)
    .get("/me", async ({ user }) => {
        return await UserService.getUser(user)
    }, {
        auth: true,
        response: {
            200: UserModel.getMeResponse,
            401: UserModel.getMeInvalid,
            404: UserModel.getMeNotFound
        },
        detail: {
            tags: ["User"],
            summary: "Get current user information",
            description: "Returns the information of the currently authenticated user.",
        },
    });
