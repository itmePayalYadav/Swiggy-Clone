"use client";

import Categories from "@/components/categories/CategoriesPage";

import HeroPage from "@/components/hero/HeroPage";
import GroceriesPage from "@/components/groceries/GroceriesPage"
import CtaPage from "@/components/cta/CtaPage";
import CitiesPage from "@/components/cities/CitiesPage";

const HomePage = () => {
    return (
        <>
            <HeroPage />
            <Categories />
            <GroceriesPage />
            <CtaPage />
            <CitiesPage/>
        </>
    );
};

export default HomePage;
