"use client";

interface GroceryCardProps {
    image: string;
    title: string; 
}

const GroceryCard: React.FC<GroceryCardProps> = ({ image, title }) => {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="w-44 h-50 relative">
                <img src={image} alt={title}  className="w-full h-full object-cover rounded-md"/>
            </div>
            <span className="text-center text-lg font-medium mt-3">{title}</span>
        </div>
    );
};

export default GroceryCard;
