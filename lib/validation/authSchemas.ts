import { z } from "zod";

// ------------------------------------------
// LOGIN SCHEMA
// ------------------------------------------
export const LoginSchema = z.object({
    phone: z
        .string()
        .min(10, "Phone number must be at least 10 digits")
        .regex(/^[0-9]+$/, "Only numbers are allowed"),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters long"),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

// ------------------------------------------
// REGISTER SCHEMA
// ------------------------------------------
export const RegisterSchema = z
    .object({
        name: z.string().min(3, "Name is too short"),
        email: z.string().email("Invalid email"),
        phone: z.string().min(10, "Phone number must be at least 10 digits"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(6, "Confirm password is required"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export type RegisterFormData = z.infer<typeof RegisterSchema>;

// ------------------------------------------
// FORGOT PASSWORD SCHEMA
// ------------------------------------------
export const ForgotPasswordSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    });

export type ForgotPasswordData = z.infer<typeof ForgotPasswordSchema>;