import { openapi, fromTypes } from "@elysiajs/openapi";
import * as z from "zod";
import { Elysia } from "elysia";
import { OpenAPI } from "./better-auth";

export const openApiPlugin = new Elysia().use(
  openapi({
    mapJsonSchema: {
      zod: z.toJSONSchema,
    },
    references: fromTypes(),
    documentation: {
      components: await OpenAPI.components,
      paths: await OpenAPI.getPaths(),
    },
  })
);
