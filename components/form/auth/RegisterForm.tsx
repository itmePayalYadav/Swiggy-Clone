"use client";

import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useRegister } from "@/hooks/useAuth";
import { RegisterResponse } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { BaseInput } from "@/components/common/BaseInput";
import { BaseButton } from "@/components/common/BaseButton";
import { RegisterFormData, RegisterSchema } from "@/lib/validation/authSchemas";

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function RegisterForm() {
  // ---------------------------------------------
  // Form Setup
  // ---------------------------------------------
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  // ---------------------------------------------
  // Mutation Hook
  // ---------------------------------------------
  const { mutate: register, isPending } = useRegister();

  // ---------------------------------------------
  // Submit Handler
  // ---------------------------------------------
  const onSubmit = (payload: RegisterFormData) => {
    const { confirmPassword, ...values } = payload;

    register(values, {
      onSuccess: (response: RegisterResponse) => {
        toast.success(response?.message || "Account created successfully!");
        form.reset();
        form.clearErrors();
      },
      onError: (error: any) => {
        const errorMsg =
          error?.response?.data?.message ||
          "Registration failed. Please try again.";
        toast.error(errorMsg);
      },
    });
  };

  // ---------------------------------------------
  // Render
  // ---------------------------------------------
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
      <BaseInput
        name="name"
        label="Full Name"
        control={form.control}
        placeholder="John Doe"
      />
      <BaseInput
        name="email"
        label="Email"
        control={form.control}
        placeholder="john@gmail.com"
        type="email"
      />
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
      <BaseInput
        name="confirmPassword"
        label="Confirm Password"
        control={form.control}
        type="password"
        placeholder="**********"
      />
      <BaseButton
        type="submit"
        loading={isPending}
        label="Create Account"
        className="mt-2"
      />
    </form>
  );
}
