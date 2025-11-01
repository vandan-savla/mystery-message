import { z } from 'zod';
import { usernameValidaton } from './signUpSchema';
const identifierValidation = z.string().refine((val) => {
    const isEmail = z.email().safeParse(val).success;
    const isUsername = usernameValidaton.safeParse(val).success;
    return isEmail || isUsername;
})


export const signInSchema = z.object({
    identifier: identifierValidation,
    password: z.string()

})