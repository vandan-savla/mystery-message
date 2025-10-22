import { z } from 'zod';

export const usernameValidaton = z.string()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be at most 30 characters long")
    .regex(/^[a-zA-Z0-9_-]+$/, "Username can only contain letters, numbers, underscores, and hyphens");

export const signUpSchema = z.object({
    username: usernameValidaton,
    email: z.email("Please enter a valid email address"),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .max(50, "Password must be less than 50 characters")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character")
})