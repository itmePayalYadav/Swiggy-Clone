"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";

// ---------------------------------------------
// Component Definition
// ---------------------------------------------
export default function BaseSheet() {
  const [activePage, setActivePage] = useState<"login" | "register" | "forgot">("login");

  // ---------------------------------------------
  // Handlers for Page Switch
  // ---------------------------------------------
  const handleSwitchToLogin = () => setActivePage("login");
  const handleSwitchToRegister = () => setActivePage("register");
  const handleSwitchToForgot = () => setActivePage("forgot");

  // ---------------------------------------------
  // Render
  // ---------------------------------------------
  return (
    <Sheet>
      <SheetTrigger asChild>
          <Button className="bg-black hover:bg-black px-7 py-6 text-white font-semibold cursor-pointer">
            Sign In
          </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="sm:max-w-md w-full py-10 px-6 overflow-y-auto transition-all duration-300"
      >
        {activePage === "login" && (
          <LoginPage
            switchToRegister={handleSwitchToRegister}
            switchToForgotPassword={handleSwitchToForgot}
          />
        )}

        {activePage === "register" && (
          <RegisterPage switchToLogin={handleSwitchToLogin} />
        )}

        {activePage === "forgot" && (
          <ForgotPasswordPage switchToLogin={handleSwitchToLogin} />
        )}
      </SheetContent>
    </Sheet>
  );
}
