"use client";

const CtaPage = () => {
    return (
        <section className="bg-gray-950 relative">
            <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between py-20 gap-10 text-white h-96">
                {/* Left Content */}
                <div className="flex-1 flex flex-col items-start">
                    <img src="/assets/dark_logo.png" alt="Logo" className="h-11 mb-3" />
                    <h1 className="text-4xl font-semibold mb-4">Get the Swiggy App Now!</h1>
                    <p className="text-gray-400">
                        For best offers and discounts curated specially for you.
                    </p>
                </div>

                {/* Right Banner Image */}
                <div className="flex-1 flex justify-end items-center absolute bottom-0 right-0">
                    <img src="/assets/app_download.png" alt="Download App Banner" className="h-80 lg:h-full object-cover rounded-lg"/>
                </div>
            </div>
        </section>
    );
};

export default CtaPage;
