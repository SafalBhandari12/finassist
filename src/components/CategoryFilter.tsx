import React from "react";
import { Filter } from "lucide-react";
import type { Category } from "../types";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className='mb-16'>
      <div className='flex items-center gap-6 mb-8'>
        <div className='flex items-center gap-3'>
          <div className='bg-brutal-primary border-3 border-brutal-black p-3 shadow-brutal transform rotate-3'>
            <Filter className='w-6 h-6 text-brutal-black' />
          </div>
          <h2 className='font-brutal text-4xl font-black text-brutal-black uppercase transform -skew-x-2'>
            Browse Categories
          </h2>
        </div>
        <div className='h-2 flex-1 bg-brutal-black border-2 border-brutal-black transform skew-x-12'></div>
      </div>

      <div className='flex flex-wrap gap-4'>
        {/* All Products Button */}
        <button
          onClick={() => onCategoryChange(null)}
          className={`
            font-mono font-black border-4 border-brutal-black px-8 py-4 transition-all duration-100 uppercase transform
            ${
              selectedCategory === null
                ? "bg-brutal-primary text-brutal-white shadow-brutal-primary translate-x-2 translate-y-2 rotate-1"
                : "bg-brutal-white text-brutal-black shadow-brutal hover:shadow-brutal-lg hover:translate-x-2 hover:translate-y-2 hover:rotate-1"
            }
          `}
        >
          All Products
        </button>

        {/* Category Buttons */}
        {categories.map((category, index) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              font-mono font-black border-4 border-brutal-black px-8 py-4 transition-all duration-100 uppercase transform
              ${
                selectedCategory === category.id
                  ? `bg-brutal-secondary text-brutal-white shadow-brutal-secondary translate-x-2 translate-y-2 ${
                      index % 2 === 0 ? "rotate-1" : "-rotate-1"
                    }`
                  : `bg-brutal-white text-brutal-black shadow-brutal hover:shadow-brutal-lg hover:translate-x-2 hover:translate-y-2 hover:${
                      index % 2 === 0 ? "rotate-1" : "-rotate-1"
                    }`
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
