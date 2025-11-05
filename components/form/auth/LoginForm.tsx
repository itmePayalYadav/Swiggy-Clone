"use client";

import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/useAuth";
import { LoginResponse } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/lib/store/authStore";
import { BaseInput } from "@/components/common/BaseInput";
import { BaseButton } from "@/components/common/BaseButton";
import { LoginFormData, LoginSchema } from "@/lib/validation/authSchemas";

// ---------------------------------------------
// Props Interface
// ---------------------------------------------
interface LoginFormProps {
  switchToForgotPassword: () => void;
}

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function LoginForm({ switchToForgotPassword }: LoginFormProps) {
  // ---------------------------------------------
  // Form Setup
  // ---------------------------------------------
  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  // ---------------------------------------------
  // Mutation Hook
  // ---------------------------------------------
  const { mutate: login, isPending } = useLogin();

  // ---------------------------------------------
  // Global Auth Store
  // ---------------------------------------------
  const setUser = useAuthStore((state) => state.setUser);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  // ---------------------------------------------
  // Submit Handler
  // ---------------------------------------------
  const onSubmit = (payload: LoginFormData) => {
    login(payload, {
      onSuccess: (response: LoginResponse) => {
        const { user, tokens } = response.data;
        setUser(user);
        setAccessToken(tokens.access);
        toast.success("Login successful!");
        form.reset();
        form.clearErrors();
      },
      onError: (error: any) => {
        const message =
          error?.response?.data?.message || "Invalid credentials.";
        toast.error(message);
      },
    });
  };

  // ---------------------------------------------
  // Render
  // ---------------------------------------------
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
      <BaseInput
        name="phone"
        label="Phone Number"
        control={form.control}
        placeholder="+91 9876543210"
        type="tel"
      />
      <BaseInput
        name="password"
        label="Password"
        control={form.control}
        type="password"
        placeholder="**********"
      />

      <div className="text-right mt-1.5">
        <button
          type="button"
          onClick={switchToForgotPassword}
          className="cursor-pointer text-sm text-primary font-medium hover:underline transition-colors duration-200"
        >
          Forgot password?
        </button>
      </div>

      <BaseButton
        type="submit"
        loading={isPending}
        label="Sign In"
        className="mt-2"
      />
    </form>
  );
}
