import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Check, FileText, Video, CreditCard } from 'lucide-react';

export default function ReservationSuccess() {
  const { id } = useParams();
  const puppy = useStore(state => state.puppies.find(p => p.id === id));

  if (!puppy) return <div className="p-8 text-center">Cachorro no encontrado</div>;

  return (
    <div className="bg-background-light min-h-screen flex flex-col items-center pb-10">
      <div className="flex flex-col items-center pt-12 pb-4 px-4">
        <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center mb-6">
          <Check className="text-gold" size={40} />
        </div>
        <h1 className="text-navy tracking-tight text-3xl font-bold leading-tight text-center pb-2 font-serif">¡Reservación Recibida!</h1>
        <p className="text-slate-600 text-sm font-normal leading-relaxed text-center max-w-xs">
          Gracias por confiar en Criadero RiodeLuna para encontrar a tu nuevo compañero.
        </p>
      </div>

      <div className="px-6 py-4 w-full">
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-lg border border-gold/20 bg-white overflow-hidden">
          <div 
            className="w-full bg-center bg-no-repeat aspect-[4/3] bg-cover border-b-4 border-gold" 
            style={{ backgroundImage: `url(${puppy.images[0]})` }}
          ></div>
          <div className="flex w-full flex-col items-center justify-center gap-1 py-6 px-4">
            <p className="text-navy text-xl font-bold leading-tight tracking-tight font-serif">{puppy.name} está esperando por ti</p>
            <p className="text-gold text-sm font-semibold uppercase tracking-widest">Yorkshire Terrier Puppy</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 w-full">
        <h3 className="text-navy text-lg font-bold mb-4 font-serif">Próximos Pasos</h3>
        <div className="space-y-4">
          <StepItem 
            icon={<FileText className="text-gold" size={20} />} 
            title="1. Revisión de tu solicitud" 
            desc="Analizaremos tu perfil en las próximas 24 horas." 
          />
          <StepItem 
            icon={<Video className="text-gold" size={20} />} 
            title="2. Entrevista personal" 
            desc="Agendaremos una breve videollamada contigo." 
          />
          <StepItem 
            icon={<CreditCard className="text-gold" size={20} />} 
            title="3. Pago del depósito" 
            desc={`Para asegurar formalmente la reserva de ${puppy.name}.`} 
          />
        </div>
      </div>

      <div className="mt-auto px-6 w-full space-y-4">
        <Link to="/" className="flex items-center justify-center w-full bg-gold hover:bg-gold/90 text-navy font-bold py-4 rounded-xl transition-all shadow-md">
          Volver al Inicio
        </Link>
        <div className="flex justify-center">
          <Link to="/guide" className="text-gold font-semibold text-sm border-b border-gold pb-0.5">
            Ver Guía de Cuidados
          </Link>
        </div>
      </div>
    </div>
  );
}

function StepItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex flex-col">
        <p className="text-sm font-bold text-navy">{title}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
    </div>
  );
}
