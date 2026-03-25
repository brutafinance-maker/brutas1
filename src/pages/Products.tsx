import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, SlidersHorizontal, Search, X } from 'lucide-react';
import { firebaseService } from '../services/firebaseService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

const CATEGORIES = ['Todos', 'Camisas', 'Shorts', 'Moletons', 'Acessórios'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'Todos';
  
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await firebaseService.getProducts();
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    
    if (categoryParam !== 'Todos') {
      result = result.filter(p => p.category === categoryParam);
    }
    
    if (searchTerm) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(result);
  }, [products, categoryParam, searchTerm]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'Todos') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-32 space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-brutamed-text uppercase">
            {categoryParam === 'Todos' ? 'PRODUTOS' : categoryParam}
          </h1>
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-12 bg-brutamed-primary" />
            <p className="text-brutamed-muted font-black uppercase tracking-[0.3em] text-[10px]">
              {filteredProducts.length} ITENS DISPONÍVEIS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:w-80 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brutamed-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="BUSCAR..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#F5F5F5] border-none rounded-full pl-14 pr-8 py-5 focus:ring-2 focus:ring-brutamed-primary/10 transition-all text-xs font-black tracking-widest uppercase placeholder:text-gray-300"
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="p-5 bg-[#F5F5F5] rounded-full hover:bg-gray-200 transition-all md:hidden text-brutamed-text"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-20">
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-72 space-y-12 sticky top-32 h-fit">
          <div className="space-y-8">
            <h3 className="font-black text-[10px] tracking-[0.3em] uppercase text-brutamed-muted border-b border-gray-100 pb-4">CATEGORIAS</h3>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={cn(
                    "text-left px-6 py-4 rounded-full font-black text-xs tracking-widest transition-all uppercase group flex items-center justify-between",
                    categoryParam === cat 
                      ? "bg-black text-white shadow-2xl" 
                      : "text-brutamed-text/40 hover:text-black hover:translate-x-2"
                  )}
                >
                  {cat}
                  {categoryParam !== cat && (
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 bg-[#F5F5F5] rounded-3xl space-y-4">
            <h4 className="font-black text-[10px] tracking-[0.2em] uppercase">FRETE GRÁTIS</h4>
            <p className="text-[10px] text-brutamed-muted font-medium leading-relaxed">Ganhe frete grátis em pedidos acima de R$ 299. Aproveite agora.</p>
          </div>
        </aside>

        {/* Mobile Filter Overlay */}
        <div className={cn(
          "fixed inset-0 bg-white z-[100] p-10 transition-transform duration-700 md:hidden",
          isFilterOpen ? "translate-y-0" : "translate-y-full"
        )}>
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-4xl font-black tracking-tighter uppercase">FILTROS</h2>
            <button onClick={() => setIsFilterOpen(false)} className="p-4 bg-[#F5F5F5] rounded-full">
              <X size={24} />
            </button>
          </div>
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="font-black text-[10px] tracking-[0.3em] uppercase text-brutamed-muted">CATEGORIAS</h3>
              <div className="grid grid-cols-1 gap-3">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      handleCategoryChange(cat);
                      setIsFilterOpen(false);
                    }}
                    className={cn(
                      "py-5 px-8 rounded-full font-black text-xs tracking-widest uppercase text-left transition-all",
                      categoryParam === cat 
                        ? "bg-black text-white" 
                        : "bg-[#F5F5F5] text-brutamed-text/40"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="space-y-6 animate-pulse">
                  <div className="aspect-[4/5] bg-[#F5F5F5] rounded-3xl" />
                  <div className="space-y-3">
                    <div className="h-3 bg-[#F5F5F5] rounded-full w-1/3" />
                    <div className="h-5 bg-[#F5F5F5] rounded-full w-3/4" />
                    <div className="h-4 bg-[#F5F5F5] rounded-full w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-32 text-center space-y-8 animate-fade-in-up">
              <div className="w-24 h-24 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto">
                <Search size={40} className="text-gray-300" />
              </div>
              <div className="space-y-2">
                <p className="text-brutamed-text font-black uppercase tracking-[0.2em] text-sm">Nenhum produto encontrado</p>
                <p className="text-brutamed-muted text-xs font-medium">Tente ajustar seus filtros ou busca.</p>
              </div>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  handleCategoryChange('Todos');
                }}
                className="bg-black text-white px-10 py-4 rounded-full font-black text-[10px] tracking-[0.2em] uppercase hover:bg-brutamed-primary transition-all"
              >
                Limpar Filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id || idx} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
