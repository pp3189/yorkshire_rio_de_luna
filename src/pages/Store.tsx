import { useStore } from '../store/useStore';
import { Search, ShoppingBag, Heart } from 'lucide-react';

export default function Store() {
  const { storeItems } = useStore();

  return (
    <div className="bg-background-light min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#560f17] px-4 py-3 shadow-sm border-b border-gold/20">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-xl font-bold text-gold tracking-wide text-center flex-1 truncate px-2">
            RiodeLuna Yorkshires
          </h1>
          <button className="relative text-gold hover:text-white transition-colors p-1 rounded-full hover:bg-white/10">
            <ShoppingBag size={24} />
            <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white border border-navy">2</span>
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-background-light">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={20} />
          </span>
          <input 
            type="text" 
            placeholder="Buscar accesorios..." 
            className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold placeholder-slate-400 transition-shadow shadow-sm"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-2">
        <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">Categorías</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          <CategoryBtn label="Todo" active />
          <CategoryBtn label="Higiene" />
          <CategoryBtn label="Descanso" />
          <CategoryBtn label="Paseo" />
          <CategoryBtn label="Juguetes" />
        </div>
      </div>

      {/* Hero Promo */}
      <div className="px-4 py-4">
        <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-md group">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZC9hBW3969qi9MCJNqLaFhX3ULo9Orl8WZImzBxEOzCmHpjSZgLB-TcRbtFJw6xGrkdY4A2H0qSADRTehGqoXBtOCCKcOAtpMs3Atkebr7SW0NXAESiUkrVOyDOUEgcCiCccmUpxOwrK4_Ek4FPwPVKKeTGD1N5U4gLb3c_v7N-PSn0Ml4-IDQ7vQ82GKZyDyRqL3Uan76crOepTSV2xsbQ8rBOQq4LMuo9zSQcj4U3fGo2ybhYkeq-Fdr0UqByQtvcZ67k7sHoyX" 
            alt="Promo" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 to-transparent flex flex-col justify-center px-6">
            <span className="text-gold text-xs font-bold uppercase tracking-widest mb-1">Nueva Colección</span>
            <h3 className="font-serif text-2xl text-white font-bold leading-tight mb-3">Estilo Real <br/>Para Tu Yorkie</h3>
            <button className="w-fit bg-gold text-navy px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white transition-colors">Ver Colección</button>
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div className="flex items-center justify-between px-4 pb-3 pt-2">
        <h2 className="font-serif text-2xl font-bold text-slate-900 tracking-tight">Accesorios de Lujo</h2>
        <button className="text-sm font-medium text-gold hover:text-gold/80 transition-colors">Ver todos</button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 px-4">
        {storeItems.map(item => (
          <div key={item.id} className="group flex flex-col">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100 mb-3 shadow-sm">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
              <button className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition-colors">
                <Heart size={16} />
              </button>
            </div>
            <div className="flex flex-col flex-1">
              <h3 className="font-serif text-base font-medium text-slate-900 line-clamp-2 leading-tight">{item.name}</h3>
              <p className="mt-1 text-xs text-slate-500">{item.badge || item.category}</p>
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm font-bold text-gold">${item.price.toFixed(2)}</p>
                <button className="text-xs font-semibold text-navy border-b border-transparent hover:border-gold hover:text-gold transition-all">Añadir</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryBtn({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <button className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 shadow-sm ring-1 ring-inset transition-all ${active ? 'bg-navy text-gold ring-gold/20' : 'bg-white text-slate-700 ring-slate-200 hover:ring-gold hover:text-gold'}`}>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
