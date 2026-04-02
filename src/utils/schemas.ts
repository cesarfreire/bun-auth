import { t, type TSchema } from 'elysia';

// Função que pega um Schema de dados (ex: Post) e devolve ele no formato padrão da API
export const createResponseSchema = <T extends TSchema>(dataSchema: T) => {
  return t.Object({
    success: t.Boolean({ default: true }),
    message: t.String({ default: 'Success' }),
    data: dataSchema
  });
};