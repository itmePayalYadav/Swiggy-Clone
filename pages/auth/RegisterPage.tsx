"use client";

import Image from "next/image";
import RegisterForm from "@/components/form/auth/RegisterForm";
import {
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// ---------------------------------------------
// Props Interface
// ---------------------------------------------
interface RegisterPageProps {
  switchToLogin: () => void;
}

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function RegisterPage({ switchToLogin }: RegisterPageProps) {
  return (
    <section className="w-full">
      {/* --------------------------------------------- */}
      {/* Header Section */}
      {/* --------------------------------------------- */}
      <SheetHeader className="px-0 mb-5">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <SheetTitle className="text-2xl font-semibold tracking-tight">
              Create Account
            </SheetTitle>
            <SheetDescription className="text-sm leading-relaxed">
              Join us and start your flavor journey today.
            </SheetDescription>
          </div>
          <div className="shrink-0">
            <Image
              src="/assets/icon.png"
              alt="Register Icon"
              width={80}
              height={80}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </SheetHeader>

      {/* --------------------------------------------- */}
      {/* Register Form */}
      {/* --------------------------------------------- */}
      <RegisterForm />

      {/* --------------------------------------------- */}
      {/* Already Have an Account */}
      {/* --------------------------------------------- */}
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          Already have an account?{" "}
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
