
import {email, z} from 'zod'

export const userValidation = z
    .string()
    .min(2,"Username should be contain atleast 2 character")
    .max(20,"username should not be contain more than 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/,"Username must not contain special character")

export const signUpSchemaValidation = z.object({
    username: userValidation,
    email: z.string().email({message: 'Invalid email address'}),
    password: z.string().min(6,{message: 'password must be atleast 6 characters'}),   
})