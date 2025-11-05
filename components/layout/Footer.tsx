"use client";

export default function Footer() {
    return (
        <footer className="bg-primary text-white px-8 md:px-20 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center py-6 text-sm text-white/90">
                <p>
                © {new Date().getFullYear()}{" "}
                <span className="font-semibold">Swiggy Clone</span>. All rights reserved.
                </p>
                <p className="mt-2 md:mt-0">
                Made by{" "}
                <span className="font-semibold text-accent hover:underline transition-all duration-200">
                    Payal Yadav
                </span>
                </p>
            </div>
        </footer>
    );
}
