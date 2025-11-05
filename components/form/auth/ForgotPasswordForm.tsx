"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { BaseInput } from "@/components/common/BaseInput";
import { BaseButton } from "@/components/common/BaseButton";
import { useForgotPassword } from "@/hooks/useAuth";
import {
    ForgotPasswordSchema,
    ForgotPasswordData,
} from "@/lib/validation/authSchemas";

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function ForgotPasswordForm() {
    // ---------------------------------------------
    // Form Setup
    // ---------------------------------------------
    const form = useForm<ForgotPasswordData>({
        resolver: zodResolver(ForgotPasswordSchema),
        defaultValues: {
        email: "",
        },
        mode: "onChange",
    });

    // ---------------------------------------------
    // Mutation Hook
    // ---------------------------------------------
    const { mutate: sendResetLink, isPending } = useForgotPassword();

    // ---------------------------------------------
    // Submit Handler
    // ---------------------------------------------
    const onSubmit = (data: ForgotPasswordData) => {
        sendResetLink(data, {
        onSuccess: (response: any) => {
            toast.success(
            response?.message || "Password reset link sent to your email!"
            );
            form.reset();
        },
        onError: (error: any) => {
            const errorMsg =
            error?.response?.data?.message ||
            "Failed to send reset link. Please try again.";
            toast.error(errorMsg);
        },
        });
    };

    // ---------------------------------------------
    // Render
    // ---------------------------------------------
    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
        {/* --------------------------------------------- */}
        {/* Email Input */}
        {/* --------------------------------------------- */}
        <BaseInput
            name="email"
            label="Email Address"
            control={form.control}
            placeholder="john@example.com"
            type="email"
        />

        {/* --------------------------------------------- */}
        {/* Submit Button */}
        {/* --------------------------------------------- */}
        <BaseButton
            type="submit"
            loading={isPending}
            disabled={isPending}
            label="Send Reset Link"
            className="mt-2"
        />
        </form>
    );
}
