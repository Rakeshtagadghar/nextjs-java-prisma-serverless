'use client';

import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900 truncate">{product.name}</h3>
        <span className="text-2xl font-bold text-green-600">${product.price.toFixed(2)}</span>
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
      
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(product)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => product.id && onDelete(product.id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
