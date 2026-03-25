import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { firebaseService } from '../services/firebaseService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await firebaseService.getProducts();
      setFeaturedProducts(products.filter(p => p.featured).slice(0, 4));
      setLoading(false);
    };
    fetchProducts();
  }, []);

  return (
    <div className="w-full overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 text-center md:text-left space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="flex justify-center md:justify-start">
              <img 
                src="https://raw.githubusercontent.com/brutafinance-maker/brt1/main/Brutamed.png" 
                alt="BrutaMed Logo" 
                className="h-20 md:h-32 w-auto object-contain brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
            <h1 className="text-7xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.8] uppercase">
              BRUTAMED <br />
              <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '2px white' }}>STORE</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-medium max-w-2xl uppercase tracking-widest">
              Estilo dentro e fora do jogo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center gap-6"
          >
            <Link to="/produtos" className="bg-white text-black px-12 py-5 rounded-full font-black text-sm tracking-[0.2em] hover:bg-brutamed-primary hover:text-white transition-all duration-500 shadow-2xl">
              COMPRAR AGORA
            </Link>
            <Link to="/produtos?category=Camisas" className="text-white border-b-2 border-white/30 hover:border-white px-2 py-2 font-black text-sm tracking-[0.2em] transition-all">
              VER LANÇAMENTOS
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid - Minimalist */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard 
            title="CAMISAS" 
            image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" 
            link="/produtos?category=Camisas"
          />
          <CategoryCard 
            title="MOLETONS" 
            image="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" 
            link="/produtos?category=Moletons"
          />
          <CategoryCard 
            title="SHORTS" 
            image="https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop" 
            link="/produtos?category=Shorts"
          />
          <CategoryCard 
            title="ACESSÓRIOS" 
            image="https://images.unsplash.com/photo-1576243345690-4e4b79b63288?q=80&w=800&auto=format&fit=crop" 
            link="/produtos?category=Acessórios"
          />
        </div>
      </section>

      {/* Featured Products - Nike Style */}
      <section className="bg-white py-24">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-brutamed-text uppercase">OS MAIS VENDIDOS</h2>
              <div className="h-2 w-24 bg-brutamed-primary" />
            </div>
            <Link to="/produtos" className="text-xs font-black tracking-[0.3em] uppercase border-b-2 border-black/10 hover:border-black transition-all py-2">
              Ver Coleção Completa
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="space-y-6 animate-pulse">
                  <div className="aspect-[3/4] bg-gray-100 rounded-3xl" />
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-100 rounded w-1/3" />
                    <div className="h-8 bg-gray-100 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product, idx) => (
                <ProductCard key={product.id || idx} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features - Minimalist Icons */}
      <section className="bg-brutamed-bg py-32">
        <div className="section-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          <FeatureItem 
            icon={<Truck size={40} strokeWidth={1.5} />}
            title="ENTREGA RÁPIDA"
            description="Logística otimizada para todo o território nacional."
          />
          <FeatureItem 
            icon={<ShieldCheck size={40} strokeWidth={1.5} />}
            title="COMPRA SEGURA"
            description="Segurança total em todas as suas transações."
          />
          <FeatureItem 
            icon={<RotateCcw size={40} strokeWidth={1.5} />}
            title="TROCA FÁCIL"
            description="Processo de devolução simples e sem custos."
          />
          <FeatureItem 
            icon={<Star size={40} strokeWidth={1.5} />}
            title="QUALIDADE BRUTA"
            description="O melhor material para quem busca o topo."
          />
        </div>
      </section>

      {/* Newsletter - Premium Design */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-black rounded-[4rem] p-16 md:p-32 text-center space-y-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brutamed-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none uppercase">
              JUNTE-SE À <br /> <span className="text-brutamed-primary">ELITE</span>
            </h2>
            <p className="text-white/50 text-xl font-medium max-w-2xl mx-auto uppercase tracking-widest">
              Receba lançamentos exclusivos e novidades em primeira mão.
            </p>
          </div>

          <form className="relative z-10 flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="SEU MELHOR E-MAIL" 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-10 py-6 text-white placeholder:text-white/30 focus:outline-none focus:border-brutamed-primary transition-all text-sm font-bold tracking-widest"
            />
            <button type="submit" className="bg-white text-black px-12 py-6 rounded-full font-black text-sm tracking-[0.2em] hover:bg-brutamed-primary hover:text-white transition-all duration-500">
              CADASTRAR
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ title, image, link, className = "" }: { title: string, image: string, link: string, className?: string }) {
  return (
    <Link to={link} className={`group relative h-80 overflow-hidden rounded-[2rem] shadow-sm ${className}`}>
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brutamed-primary/60 via-transparent to-transparent" />
      <div className="absolute bottom-8 left-8 space-y-2">
        <h3 className="text-3xl font-black text-white tracking-tight">{title}</h3>
        <span className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          Explorar <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="space-y-4 text-center md:text-left bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex justify-center md:justify-start">{icon}</div>
      <h3 className="font-black text-xl tracking-tight text-brutamed-text uppercase">{title}</h3>
      <p className="text-brutamed-text/60 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
