import React from 'react';
import { Edit2, Trash2, MoreVertical } from 'lucide-react';

interface ProductProps {
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}

const ProductCard: React.FC<ProductProps> = ({ name, price, stock, category, image }) => {
  return (
    <div className="group bg-white rounded-3xl border border-amber-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-rose-50">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="bg-white/90 backdrop-blur p-2 rounded-full shadow-lg text-gray-600 hover:text-amber-600">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">{category}</span>
        <h4 className="text-lg font-bold text-gray-800 mt-1 truncate">{name}</h4>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-black text-amber-600">${price}</span>
          <span className={`text-xs px-2 py-1 rounded-md font-medium ${stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {stock > 0 ? `${stock} in stock` : 'Out of Stock'}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-5">
          <button className="flex items-center justify-center gap-2 py-2 bg-amber-50 text-amber-600 rounded-xl font-semibold text-sm hover:bg-amber-100 transition-colors">
            <Edit2 className="w-4 h-4" /> Edit
          </button>
          <button className="flex items-center justify-center gap-2 py-2 bg-rose-50 text-rose-500 rounded-xl font-semibold text-sm hover:bg-rose-100 transition-colors">
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;