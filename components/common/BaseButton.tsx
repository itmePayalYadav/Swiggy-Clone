"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface BaseButtonProps {
    type?: "button" | "submit" | "reset";
    loading?: boolean;
    label: string;
    className?: string;
    onClick?: () => void;
    disabled?: boolean;
}

export function BaseButton({
    type = "button",
    loading = false,
    label,
    className = "",
    onClick,
    disabled = false,
    }: BaseButtonProps) {
    return (
        <Button
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={cn(
            "w-full font-semibold cursor-pointer text-base py-6 transition-all duration-200 flex items-center justify-center gap-2",
            className
        )}
        >
        {loading ? (
            <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading ...</span>
            </>
        ) : (
            label
        )}
        </Button>
    );
}
