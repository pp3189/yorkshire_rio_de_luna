import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Heart, ChevronDown } from 'lucide-react';

export default function Puppies() {
  const { puppies } = useStore();

  return (
    <div className="pb-24 bg-background-light min-h-screen">
      <header className="bg-[#560f17] p-6 pt-12 pb-8 flex flex-col items-center justify-center border-b border-gold/20">
        <h1 className="text-gold text-2xl font-bold tracking-widest uppercase text-center">RiodeLuna</h1>
        <p className="text-gold/80 text-xs tracking-[0.2em] font-medium mt-1">YORKSHIRE TERRIERS</p>
      </header>

      <main className="px-4 py-6">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-semibold text-navy leading-tight">Cachorros Disponibles</h2>
          <div className="h-1 w-12 bg-gold mt-2 rounded-full"></div>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gold/30 bg-white px-5 transition-colors active:bg-gold/10">
            <p className="text-navy text-sm font-medium">Filtrar por Género</p>
            <ChevronDown className="text-gold" size={18} />
          </button>
          <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gold/30 bg-white px-5 transition-colors active:bg-gold/10">
            <p className="text-navy text-sm font-medium">Filtrar por Edad</p>
            <ChevronDown className="text-gold" size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {puppies.map(puppy => (
            <div key={puppy.id} className="flex flex-col group">
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-gold/20 shadow-sm mb-3">
                <div 
                  className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110" 
                  style={{ backgroundImage: `url(${puppy.images[0]})` }}
                ></div>
                <div className="absolute top-2 right-2 bg-navy/80 backdrop-blur-sm p-1.5 rounded-full">
                  <Heart className="text-gold" size={16} />
                </div>
                {puppy.status !== 'Disponible' && (
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-navy text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                    {puppy.status}
                  </div>
                )}
              </div>
              <div className="px-1">
                <h3 className="text-navy text-xl font-serif font-bold">{puppy.name}</h3>
                <p className="text-slate-500 text-xs mb-3 italic">{puppy.color} • {puppy.dob}</p>
                <Link to={`/puppies/${puppy.id}`} className="block text-center w-full py-2.5 rounded-lg border border-gold text-gold text-xs font-bold uppercase tracking-wider hover:bg-gold hover:text-navy transition-all">
                  Ver Detalles
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
