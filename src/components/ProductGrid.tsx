import React from "react";
import { Search } from "lucide-react";
import type { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  selectedCategory: string | null;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCategory,
}) => {
  const filteredProducts = selectedCategory
    ? products.filter(
        (product) =>
          product.categoryId === selectedCategory && product.isPublished
      )
    : products.filter((product) => product.isPublished);

  if (filteredProducts.length === 0) {
    return (
      <div className='text-center py-20'>
        <div className='bg-brutal-white border-5 border-brutal-black shadow-brutal-xl p-12 inline-block transform -rotate-2'>
          <div className='mb-6 transform rotate-2'>
            <div className='w-24 h-24 bg-brutal-secondary border-4 border-brutal-black mx-auto flex items-center justify-center shadow-brutal-lg'>
              <Search className='w-12 h-12 text-brutal-white' />
            </div>
          </div>
          <h3 className='font-brutal text-3xl font-black text-brutal-black mb-4 uppercase transform skew-x-3'>
            NO PRODUCTS FOUND
          </h3>
          <p className='font-mono text-base text-brutal-gray-700 font-bold transform -skew-x-2'>
            Try selecting a different category or check back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
      {filteredProducts.map((product, index) => (
        <div
          key={product.id}
          className={`transform ${
            index % 2 === 0 ? "rotate-1" : "-rotate-1"
          } hover:rotate-0 transition-transform duration-200`}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
