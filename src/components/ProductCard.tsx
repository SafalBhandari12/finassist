import React, { useState } from "react";
import { Package, Eye, ShoppingCart, Hash, Barcode } from "lucide-react";
import type { Product, ProductVariant } from "../types";
import Card from "./Card";
import Button from "./Button";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants.length > 0 ? product.variants[0] : null
  );

  const displayPrice = selectedVariant
    ? selectedVariant.estimatedPrice
    : product.estimatedPrice;
  const displayStock = selectedVariant ? selectedVariant.stock : product.stock;
  const displayName = selectedVariant ? selectedVariant.name : product.name;

  const getStockStatus = (stock: number) => {
    if (stock === 0)
      return {
        text: "OUT OF STOCK",
        color: "bg-brutal-error",
        textColor: "text-brutal-white",
      };
    if (stock < 10)
      return {
        text: "LOW STOCK",
        color: "bg-brutal-warning",
        textColor: "text-brutal-black",
      };
    return {
      text: "IN STOCK",
      color: "bg-brutal-success",
      textColor: "text-brutal-black",
    };
  };

  const stockStatus = getStockStatus(displayStock);

  return (
    <Card
      shadow='default'
      padding='sm'
      className='h-full flex flex-col group hover:shadow-brutal-lg transition-all duration-100 hover:transform hover:-translate-y-2 hover:translate-x-1'
    >
      {/* Product Image */}
      <div className='relative w-full h-52 bg-brutal-gray-100 border-3 border-brutal-black mb-4 overflow-hidden transform rotate-1'>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 -rotate-1'
          />
        ) : (
          <div className='w-full h-full flex items-center justify-center bg-brutal-gray-50 -rotate-1'>
            <div className='text-center'>
              <Package className='w-12 h-12 mx-auto mb-3 text-brutal-gray-400' />
              <span className='font-mono text-xs text-brutal-gray-500 font-bold uppercase'>
                NO IMAGE
              </span>
            </div>
          </div>
        )}

        {/* Stock Badge */}
        <div className='absolute top-3 right-3 transform -rotate-2'>
          <span
            className={`${stockStatus.color} ${stockStatus.textColor} px-3 py-2 border-3 border-brutal-black font-mono text-xs font-black shadow-brutal-sm uppercase`}
          >
            {stockStatus.text}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className='flex-grow p-2'>
        <div className='mb-4'>
          <h3 className='font-brutal text-xl font-black text-brutal-black mb-3 leading-tight uppercase transform -skew-x-1'>
            {displayName}
          </h3>
          <p className='font-sans text-sm text-brutal-gray-700 mb-4 line-clamp-2 leading-relaxed font-medium'>
            {product.description}
          </p>

          {/* Product Code */}
          <div className='flex flex-wrap gap-2 mb-4'>
            <span className='bg-brutal-black text-brutal-white px-3 py-2 text-xs font-mono font-black border-2 border-brutal-black shadow-brutal-sm flex items-center gap-2 uppercase transform rotate-1'>
              <Hash className='w-3 h-3' />
              {product.code}
            </span>
            <span className='bg-brutal-secondary text-brutal-white px-3 py-2 text-xs font-mono font-black border-2 border-brutal-black shadow-brutal-sm flex items-center gap-2 uppercase transform -rotate-1'>
              <Barcode className='w-3 h-3' />
              {selectedVariant?.sku || product.sku}
            </span>
          </div>
        </div>

        {/* Variants Selection */}
        {product.variants.length > 0 && (
          <div className='mb-6'>
            <h4 className='font-brutal font-black text-sm mb-3 text-brutal-black uppercase'>
              OPTIONS:
            </h4>
            <div className='flex flex-wrap gap-2'>
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`
                    font-mono text-xs border-3 px-3 py-2 transition-all duration-100 font-bold uppercase transform
                    ${
                      selectedVariant?.id === variant.id
                        ? "bg-brutal-primary text-brutal-black border-brutal-black shadow-brutal rotate-1 translate-x-1 translate-y-1"
                        : "bg-brutal-white text-brutal-black border-brutal-black shadow-brutal-sm hover:shadow-brutal hover:transform hover:rotate-1 hover:translate-x-1 hover:translate-y-1"
                    }
                  `}
                >
                  {Object.entries(variant.values)
                    .map(([, value]) => value)
                    .join(", ")}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price */}
        <div className='mb-6'>
          <div className='bg-brutal-accent border-4 border-brutal-black p-4 shadow-brutal-lg transform -rotate-1'>
            <div className='flex items-baseline justify-between rotate-1'>
              <span className='font-brutal text-2xl font-black text-brutal-black uppercase'>
                NPR {displayPrice.toLocaleString()}
              </span>
              <span className='font-mono text-xs text-brutal-black bg-brutal-white px-3 py-2 border-2 border-brutal-black font-bold uppercase transform rotate-2'>
                Stock: {displayStock}
              </span>
            </div>
            {product.price > 0 && product.price !== displayPrice && (
              <span className='block font-mono text-sm text-brutal-gray-600 line-through mt-2 rotate-1'>
                NPR {product.price.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className='flex gap-3 p-2'>
        <Button
          variant='primary'
          size='sm'
          className='flex-1 flex items-center justify-center gap-2'
          disabled={displayStock === 0}
        >
          <ShoppingCart className='w-4 h-4' />
          ADD TO CART
        </Button>
        <Button
          variant='secondary'
          size='sm'
          disabled={displayStock === 0}
          className='px-4 flex items-center justify-center'
        >
          <Eye className='w-4 h-4' />
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
