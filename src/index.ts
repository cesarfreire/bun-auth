import { Elysia } from "elysia";
import { betterAuthPlugin, OpenAPI } from "./http/plugins/better-auth";
import { openApiPlugin } from "./http/plugins/openapi";
import { corsPlugin } from "./http/plugins/cors";
import { ConflictError } from "./http/errors/conflict-error";
import { userRoutes } from "./http/modules/user";
import type { StandardResponse } from "./utils/response";

const app = new Elysia()
  .use(openApiPlugin)
  .use(corsPlugin)
  .use(betterAuthPlugin)
  .use(userRoutes)
  .get("/", () => "Hello Elysia")
  .error("CONFLICT_ERROR", ConflictError)
  .mapResponse(({ responseValue }) => {
    // Se a resposta já for uma instância de Response (ex: redirect, arquivo), não mexemos
    if (responseValue instanceof Response) return responseValue;

    // Verificamos se a resposta já está formatada (se usamos o helper ApiResponse no controller)
    const isFormatted =
      typeof responseValue === "object" &&
      responseValue !== null &&
      "success" in responseValue &&
      "data" in responseValue;

    const payload = isFormatted
      ? responseValue
      : ({
          success: true,
          message: "Operação realizada com sucesso", // Mensagem padrão
          data: responseValue,
        } as StandardResponse);

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        "content-type": "application/json",
      },
    });
  })
  .onError(({ code, error, set }) => {
    switch (code) {
      case "CONFLICT_ERROR":
        set.status = 409;
        break;
      case "VALIDATION":
        set.status = 400;
        break;
      case "NOT_FOUND":
        set.status = 404;
        break;
      default:
        set.status = 500;
        break;
    }

    // Retorno padrão de erro
    return {
      success: false,
      message: error.toString() || "Erro interno do servidor",
      data: code === "VALIDATION" ? error.all : null, // Retorna detalhes se for erro de validação
    } as StandardResponse;
  })
  .listen(3333);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
