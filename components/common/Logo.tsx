"use client";

import Image from 'next/image';

const Logo = ({ width = 150, height = 50, className = "" }) => {
    return (
        <div className={`flex items-center ${className}`}>
            <Image 
                src="/assets/logo.png" 
                alt="Logo" 
                width={width} 
                height={height} 
            />
        </div>
    );
};

export default Logo;
