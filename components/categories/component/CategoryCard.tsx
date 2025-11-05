"use client";

interface CategoryCardProps {
    image: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ image }) => {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="w-44 h-44 relative">
                <img
                    src={image}
                    alt={image}
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
};

export default CategoryCard;
