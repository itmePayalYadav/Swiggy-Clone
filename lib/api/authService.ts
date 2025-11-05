import axiosInstance from "@/lib/axios";
import { LoginForm, RegisterForm, ForgotPasswordForm } from "@/types/auth";

// ------------------------------------------
// LOGIN SERVICE
// ------------------------------------------
export const login = async (payload: LoginForm) => {
    const res = await axiosInstance.post("/accounts/login/", payload);
    return res.data; 
};

// ------------------------------------------
// REGISTER SERVICE
// ------------------------------------------
export const register = async (payload: RegisterForm) => {
    const res = await axiosInstance.post("/accounts/register/", payload);
    return res.data; 
};

// ------------------------------------------
// FORGOT PASSWORD SERVICE
// ------------------------------------------
export const forgotPassword = async (payload: ForgotPasswordForm) => {
    const res = await axiosInstance.post("/accounts/password/forgot/", payload);
    return res.data; 
};
