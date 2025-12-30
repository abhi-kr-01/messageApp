import {z} from 'zod';

export const messageSchemaValidation = z.object({
    content: z.string()
    .min(10,{message: 'content must be at least 10 character'})
    .max(300,{message: 'length of character must not be more than 300'})
})