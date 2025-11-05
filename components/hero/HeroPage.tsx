"use client";

import Image from "next/image";
import SearchBar from "@/components/hero/component/Search";
import Card from "@/components/hero/component/Card";

const HeroPage = () => {
    return (
        <section className="bg-primary relative pb-20">
            <div className="container w-full mx-auto">
                {/* Left & Right Background Images */}
                <div className="absolute top-0 left-0 w-80 h-full">
                <Image
                    src="/assets/home/Veggies_new.png"
                    alt="Veggies"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                </div>
                <div className="absolute top-0 right-0 w-80 h-full">
                <Image
                    src="/assets/home/Sushi_replace.png"
                    alt="Sushi"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                </div>

                {/* Search Bar */}
                <div className="relative flex justify-center pt-16">
                <SearchBar />
                </div>

                {/* Cards Section */}
                <div className="flex justify-center gap-6 mt-16">
                    <Card src="/assets/home/food_delivery.png" alt="Food Delivery" />
                    <Card src="/assets/home/instamart.png" alt="Instamart" />
                </div>
            </div>
        </section>
    );
};

export default HeroPage;
