import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, Share2, Award } from 'lucide-react';

export default function ChampionProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const champion = useStore(state => state.champions.find(c => c.id === id));

  if (!champion) return <div className="p-8 text-center">Campeón no encontrado</div>;

  return (
    <div className="bg-background-light text-slate-900 min-h-screen">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between p-4 bg-white/80 backdrop-blur-md border-b border-gold/10">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gold/10 transition-colors">
          <ArrowLeft className="text-gold" />
        </button>
        <h1 className="text-xl font-serif font-bold text-gold tracking-tight">Criadero RiodeLuna</h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gold/10 transition-colors">
          <Share2 className="text-gold" />
        </button>
      </nav>

      {/* Hero Section */}
      <div className="relative w-full aspect-[4/5]">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${champion.images[0]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent"></div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h2 className="text-5xl font-serif font-bold text-gold italic">{champion.name}</h2>
          <p className="text-gold/80 text-lg font-medium mt-1">{champion.title}</p>
        </div>
      </div>

      {/* Vital Stats Grid */}
      <div className="px-4 py-8">
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Color" value={champion.color} />
          <StatBox label="Peso" value={champion.weight} />
          <StatBox label="Nacimiento" value={champion.dob} />
        </div>
      </div>

      {/* Pedigree Section */}
      <div className="px-6 py-4 space-y-6">
        <h3 className="text-2xl font-serif font-bold text-gold border-b border-gold/10 pb-2">Pedigree</h3>
        <div className="space-y-2">
          <PedigreeItem label="Padre" value={champion.sire} />
          <PedigreeItem label="Madre" value={champion.dam} />
          <PedigreeItem label="Abuelo Paterno" value={champion.grandsire} />
        </div>
      </div>

      {/* Gallery Section */}
      <div className="px-6 py-8">
        <h3 className="text-2xl font-serif font-bold text-gold mb-4">Galería de {champion.name}</h3>
        <div className="grid grid-cols-2 gap-2">
          {champion.images.slice(1).map((img, i) => (
            <div key={i} className={`rounded-lg overflow-hidden border border-gold/10 ${i === 2 ? 'col-span-2 h-48' : 'aspect-square'}`}>
              <img className="w-full h-full object-cover" src={img} alt={`${champion.name} ${i}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-gold/20 flex flex-col gap-3 max-w-[430px] mx-auto z-50">
        <button className="w-full flex items-center justify-center bg-gold text-navy h-14 rounded-xl font-bold text-lg shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform">
          <Award size={20} className="mr-2" />
          Solicitar Servicio de Stud
        </button>
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gold/20 bg-gold/5 p-4">
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wider text-gold/80 font-bold">{label}</span>
        <span className="text-lg font-semibold text-navy">{value}</span>
      </div>
    </div>
  );
}

function PedigreeItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gold/10">
      <span className="text-slate-500">{label}</span>
      <span className="font-bold text-navy">{value}</span>
    </div>
  );
}
