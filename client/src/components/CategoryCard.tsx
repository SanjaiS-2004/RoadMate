import { FC } from 'react';
import { type ServiceCategory } from '@shared/schema';

interface CategoryCardProps {
  category: ServiceCategory;
  onClick: (id: number) => void;
}

const CategoryCard: FC<CategoryCardProps> = ({ category, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl p-3 shadow-sm flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onClick(category.id)}
    >
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
        <i className={`fa-solid fa-${category.icon} text-primary text-xl`}></i>
      </div>
      <span className="text-xs font-medium">{category.name}</span>
    </div>
  );
};

export default CategoryCard;
