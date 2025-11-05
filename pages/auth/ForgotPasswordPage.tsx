"use client";

import Image from "next/image";
import ForgotPasswordForm from "@/components/form/auth/ForgotPasswordForm";
import {
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// ---------------------------------------------
// Props Interface
// ---------------------------------------------
interface ForgotPasswordPageProps {
  switchToLogin: () => void;
}

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function ForgotPasswordPage({
  switchToLogin,
}: ForgotPasswordPageProps) {
  return (
    <section className="w-full">
      {/* --------------------------------------------- */}
      {/* Header Section */}
      {/* --------------------------------------------- */}
      <SheetHeader className="px-0 mb-5">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <SheetTitle className="text-2xl font-semibold tracking-tight">
              Forgot Password
            </SheetTitle>
            <SheetDescription className="text-sm leading-relaxed">
              Recover access with your registered email.
            </SheetDescription>
          </div>

          <div className="shrink-0">
            <Image
              src="/assets/icon.png"
              alt="Password Reset Icon"
              width={80}
              height={80}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </SheetHeader>

      {/* --------------------------------------------- */}
      {/* Forgot Password Form */}
      {/* --------------------------------------------- */}
      <ForgotPasswordForm />

      {/* --------------------------------------------- */}
      {/* Back to Login Link */}
      {/* --------------------------------------------- */}
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          Remember your password?{" "}
          <button
            type="button"
            onClick={switchToLogin}
            className="text-primary font-semibold hover:underline transition-colors duration-200 focus:outline-none"
          >
            Sign In
          </button>
        </p>
      </div>
    </section>
  );
}
