"use client";

import Image from "next/image";
import LoginForm from "@/components/form/auth/LoginForm";
import {
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

// ---------------------------------------------
// Props Interface
// ---------------------------------------------
interface LoginPageProps {
    switchToRegister: () => void;
    switchToForgotPassword: () => void;
}

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function LoginPage({
    switchToRegister,
    switchToForgotPassword,
    }: LoginPageProps) {
    return (
        <section className="w-full">
        {/* --------------------------------------------- */}
        {/* Header Section */}
        {/* --------------------------------------------- */}
        <SheetHeader className="px-0 mb-5">
            <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                    <SheetTitle className="text-2xl font-semibold tracking-tight">
                        Sign In
                    </SheetTitle>
                    <SheetDescription className="text-sm leading-relaxed">
                        Access your account to enjoy seamless meal ordering.
                    </SheetDescription>
                </div>
                <div className="shrink-0">
                    <Image src="/assets/icon.png" alt="Login Icon" width={80} height={80} className="object-cover" priority/>
                </div>
            </div>
        </SheetHeader>

        {/* --------------------------------------------- */}
        {/* Login Form */}
        {/* --------------------------------------------- */}
        <LoginForm switchToForgotPassword={switchToForgotPassword} />

        {/* --------------------------------------------- */}
        {/* Create Account Link */}
        {/* --------------------------------------------- */}
        <div className="text-center text-sm text-muted-foreground mt-8">
            <p>
                Don’t have an account?{" "}
                <button type="button" onClick={switchToRegister} className="text-primary cursor-pointer font-semibold hover:underline transition-all duration-200 focus:outline-none">
                    Create new account
                </button>
            </p>
        </div>
        </section>
    );
}
