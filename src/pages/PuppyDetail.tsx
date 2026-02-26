import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, Share2, ShieldCheck, Syringe, Stethoscope } from 'lucide-react';

export default function PuppyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const puppy = useStore(state => state.puppies.find(p => p.id === id));

  if (!puppy) return <div className="p-8 text-center">Cachorro no encontrado</div>;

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
          style={{ backgroundImage: `url(${puppy.images[0]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent"></div>
        </div>
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-gold text-navy px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase shadow-lg shadow-gold/20">
            {puppy.status}
          </span>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h2 className="text-5xl font-serif font-bold text-gold italic">{puppy.name}</h2>
          <p className="text-gold/80 text-lg font-medium mt-1">Yorkshire Terrier {puppy.color}</p>
        </div>
      </div>

      {/* Vital Stats Grid */}
      <div className="px-4 py-8">
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Género" value={puppy.gender} />
          <StatBox label="Color" value={puppy.color} />
          <StatBox label="Nacimiento" value={puppy.dob} />
          <StatBox label="Peso Adulto" value={puppy.weightEst} />
        </div>
      </div>

      {/* Health & Quality Section */}
      <div className="px-6 py-4 space-y-6">
        <h3 className="text-2xl font-serif font-bold text-gold border-b border-gold/10 pb-2">Salud y Calidad</h3>
        <div className="space-y-4">
          <HealthItem 
            icon={<ShieldCheck className="text-gold" />} 
            title="Registro FCM" 
            desc="Pedigree internacional garantizado" 
          />
          <HealthItem 
            icon={<Syringe className="text-gold" />} 
            title="Vacunación Completa" 
            desc="Esquema al día según su edad" 
          />
          <HealthItem 
            icon={<Stethoscope className="text-gold" />} 
            title="Certificado Veterinario" 
            desc="Revisión exhaustiva antes de entrega" 
          />
        </div>
      </div>

      {/* Gallery Section */}
      <div className="px-6 py-8">
        <h3 className="text-2xl font-serif font-bold text-gold mb-4">Galería de {puppy.name}</h3>
        <div className="grid grid-cols-2 gap-2">
          {puppy.images.slice(1).map((img, i) => (
            <div key={i} className={`rounded-lg overflow-hidden border border-gold/10 ${i === 2 ? 'col-span-2 h-48' : 'aspect-square'}`}>
              <img className="w-full h-full object-cover" src={img} alt={`${puppy.name} ${i}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="px-6 pb-32">
        <h3 className="text-2xl font-serif font-bold text-gold mb-3">Sobre {puppy.name}</h3>
        <p className="text-slate-600 leading-relaxed italic">
          {puppy.description}
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-gold/20 flex flex-col gap-3 max-w-[430px] mx-auto z-50">
        <Link to={`/reservation/${puppy.id}`} className="w-full flex items-center justify-center bg-gold text-navy h-14 rounded-xl font-bold text-lg shadow-lg shadow-gold/20 active:scale-[0.98] transition-transform">
          Reservar a {puppy.name}
        </Link>
        <button className="w-full border border-gold/40 text-gold h-14 rounded-xl font-bold text-lg active:scale-[0.98] transition-transform">
          Solicitar más información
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

function HealthItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-lg leading-tight text-navy">{title}</h4>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </div>
  );
}
