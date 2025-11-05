"use client";

import { useMutation } from "@tanstack/react-query";
import { login, register, forgotPassword } from "@/lib/api/authService";

// ------------------------------------------
// LOGIN HOOK
// ------------------------------------------
export const useLogin = () => {
    return useMutation({
        mutationFn: login,
    });
};

// ------------------------------------------
// REGISTER HOOK
// ------------------------------------------
export const useRegister = () => {
    return useMutation({
        mutationFn: register,
    });
};

// ------------------------------------------
// FORGOT PASSWORD HOOK
// ------------------------------------------
export const useForgotPassword = () => {
    return useMutation({
        mutationFn: forgotPassword,
    });
};
