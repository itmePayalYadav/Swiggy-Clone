"use client";

import Image from "next/image";

interface CardProps  {
    src: string,
    alt: string,
}

const Card = ({ src, alt }: CardProps) => {
    return (
        <div className="relative w-xl h-96 rounded-xl overflow-hidden cursor-pointer">
            <Image src={src} alt={alt} fill className="object-cover" priority />
        </div>
    );
};

export default Card;
