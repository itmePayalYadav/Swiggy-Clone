import { User } from "@/types/user"

// ==========================================
// FORM TYPES
// ==========================================
export interface LoginForm {
    phone: string,
    password: string
}

export interface RegisterForm {
    name: string,
    email: string
    phone: string
    password: string
}

export interface ForgotPasswordForm {
    email: string,
}

export interface Tokens {
    access: string;
    refresh: string;
}

// ==========================================
// RESPONSE TYPES
// ==========================================
export interface LoginResponse {
    statusCode: number;
    data: {
        user: User;
        tokens: Tokens;
    };
    message: string;
    success: boolean;
}

export interface RegisterResponse {
    statusCode: number;
    data: {
        name: string;
        email: string;
        phone: string;
    };
    message: string;
    success: boolean;
}
