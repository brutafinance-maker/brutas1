import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white transition-all duration-500"
    >
      <Link to={`/produto/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-[#F5F5F5] rounded-3xl mb-6">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <button className="w-full bg-white text-black py-4 rounded-full font-black text-[10px] tracking-[0.2em] uppercase shadow-2xl hover:bg-brutamed-primary hover:text-white transition-colors">
            VER DETALHES
          </button>
        </div>

        {product.featured && (
          <div className="absolute top-6 left-6 bg-white text-black text-[9px] font-black tracking-[0.2em] px-4 py-2 rounded-full shadow-sm uppercase">
            Destaque
          </div>
        )}
      </Link>

      <div className="space-y-1 px-2">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            <p className="text-[10px] text-brutamed-muted font-bold uppercase tracking-widest">{product.category}</p>
            <Link to={`/produto/${product.id}`}>
              <h3 className="font-bold text-lg text-brutamed-text leading-tight hover:text-brutamed-primary transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>
          <span className="font-black text-lg text-brutamed-text whitespace-nowrap">R$ {product.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
