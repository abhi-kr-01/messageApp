import {z} from 'zod'

export const signInSchemaValidation = z.object({
    identifier : z.string(),    // identifier can be email,username,mobile no. anything which is used for validate
    // used in production "identifier";
    password: z.string(),
})