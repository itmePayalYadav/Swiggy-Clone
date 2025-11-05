"use client";

import Heading from "@/components/common/Heading";

const foodDeliveryCities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
    "Kolkata",
    "Chennai",
    "Ahmedabad",
    "Chandigarh",
    "Jaipur",
    "Kochi",
    "Coimbatore",
    "Lucknow",
    "Nagpur",
    "Vadodara",
    "Indore",
    "Vizag",
    "Surat",
    "Dehradun",
    "Noida",
    "Vijayawada",
    "Mysore",
    "Nashik",
    "Pondicherry",
    "Bhubaneswar",
    "Central Goa",
    "Thiruvananthapuram",
    "Mangaluru",
    "Faridabad",
    "Guntur",
];

const groceryDeliveryCities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
    "Kolkata",
    "Chennai",
    "Ahmedabad",
    "Chandigarh",
    "Jaipur",
    "Kochi",
    "Coimbatore",
    "Lucknow",
    "Nagpur",
    "Vadodara",
    "Indore",
    "Vizag",
    "Surat",
    "Dehradun",
    "Noida",
    "Vijayawada",
    "Mysore",
    "Nashik",
    "Pondicherry",
    "Bhubaneswar",
    "Central Goa",
    "Thiruvananthapuram",
    "Mangaluru",
    "Faridabad",
    "Guntur",
];

const CitiesPage = () => {
    return (
        <section className="container mx-auto mb-12">
            <Heading label="Cities with Food Delivery" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {foodDeliveryCities.map((city) => (
                    <span key={city} className="text-sm text-gray-700 border border-gray-300 py-5 text-center rounded-xl cursor-pointer transition">
                        Order food online in {city}
                    </span>
                ))}
            </div>
            <Heading label="Cities with Grocery Delivery" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {groceryDeliveryCities.map((city) => (
                    <span key={city} className="text-sm text-gray-700 border border-gray-300 py-5 text-center rounded-xl cursor-pointer transition">
                        Order food online in {city}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default CitiesPage;
