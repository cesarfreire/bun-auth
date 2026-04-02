import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
    getMeResponse: t.Object({
        success: t.Boolean(),
        user: t.Object({
            id: t.String(),
            name: t.String(),
            email: t.String(),
            emailVerified: t.Boolean(),
            image: t.Optional(t.Nullable(t.String())),
            createdAt: t.Date(),
            updatedAt: t.Date(),
        }),
    }),
    getMeInvalid: t.Object({
        success: t.Boolean(),
        message: t.Literal('Unauthorized')
    }),
    getMeNotFound: t.Object({
        success: t.Boolean(),
        message: t.Literal('User not found')
    })
} as const

export type UserModel = {
    [k in keyof typeof UserModel]: UnwrapSchema<typeof UserModel[k]>
}