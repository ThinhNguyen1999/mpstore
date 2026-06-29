import React from 'react';
import { Product } from '../services/productService';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/200?text=' + encodeURIComponent(product.name);
          }}
          className="w-full h-full object-contain p-2"
        />
      </div>
      
      <div className="p-5">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-gold mb-2">{product.category}</span>
        <h3 className="text-lg font-bold text-brand-brown mb-2 line-clamp-2 min-h-14">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-xl font-bold text-brand-gold">
            {product.price.toLocaleString('vi-VN')}₫
          </span>
          <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `Còn ${product.stock}` : 'Hết hàng'}
          </span>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className={`w-full btn ${product.stock > 0 ? 'btn-primary' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          🛒 Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
