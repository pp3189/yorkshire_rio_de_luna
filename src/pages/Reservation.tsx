import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, User, Mail, Phone, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Reservation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const puppy = useStore(state => state.puppies.find(p => p.id === id));
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: ''
  });

  if (!puppy) return <div className="p-8 text-center">Cachorro no encontrado</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // En un caso real, aquí se enviaría la información
    navigate(`/reservation-success/${puppy.id}`);
  };

  return (
    <div className="bg-background-light min-h-screen pb-24">
      {/* Header */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="text-navy flex size-12 shrink-0 items-center cursor-pointer">
          <ArrowLeft />
        </button>
        <h2 className="text-navy text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Reservación</h2>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-2 p-4 pt-0">
        <div className="flex justify-between items-end">
          <p className="text-navy/60 text-xs font-semibold uppercase tracking-widest">Paso 1 de 3</p>
          <p className="text-gold text-sm font-bold">33%</p>
        </div>
        <div className="rounded-full bg-gold/10 h-1.5 overflow-hidden">
          <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: '33%' }}></div>
        </div>
      </div>

      {/* Puppy Info */}
      <div className="flex p-6">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div className="relative p-1 rounded-full border-2 border-gold/30">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-28 w-28 ring-4 ring-background-light" 
                style={{ backgroundImage: `url(${puppy.images[0]})` }}
              ></div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <h1 className="font-serif text-navy text-3xl font-bold tracking-tight text-center">{puppy.name}</h1>
              <p className="text-gold text-sm font-semibold uppercase tracking-widest mt-1">Criadero Río de Luna</p>
              <p className="text-navy/40 text-xs font-medium mt-1 italic">Cachorro Yorkshire Terrier Seleccionado</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 pb-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gold/10 p-6 flex flex-col gap-6">
          <h3 className="font-serif text-navy text-2xl font-bold border-b border-gold/10 pb-4">Detalles Personales</h3>
          
          <div className="flex flex-col gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-navy text-sm font-semibold ml-1">Nombre Completo</span>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={20} />
                <input 
                  required
                  type="text" 
                  className="flex w-full rounded-xl text-navy focus:outline-none focus:ring-2 focus:ring-gold/20 border border-gold/10 bg-background-light h-14 pl-12 placeholder:text-navy/30 text-base" 
                  placeholder="Ej. Alexander Hamilton" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-navy text-sm font-semibold ml-1">Correo Electrónico</span>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={20} />
                <input 
                  required
                  type="email" 
                  className="flex w-full rounded-xl text-navy focus:outline-none focus:ring-2 focus:ring-gold/20 border border-gold/10 bg-background-light h-14 pl-12 placeholder:text-navy/30 text-base" 
                  placeholder="alexander@ejemplo.com" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-navy text-sm font-semibold ml-1">Teléfono</span>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={20} />
                <input 
                  required
                  type="tel" 
                  className="flex w-full rounded-xl text-navy focus:outline-none focus:ring-2 focus:ring-gold/20 border border-gold/10 bg-background-light h-14 pl-12 placeholder:text-navy/30 text-base" 
                  placeholder="+52 (555) 000-0000" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-navy text-sm font-semibold ml-1">Tu Experiencia con Yorkies</span>
              <div className="relative">
                <textarea 
                  required
                  className="flex w-full rounded-xl text-navy focus:outline-none focus:ring-2 focus:ring-gold/20 border border-gold/10 bg-background-light min-h-32 p-4 placeholder:text-navy/30 text-base resize-none" 
                  placeholder="Cuéntanos sobre el entorno de tu hogar..."
                  value={formData.experience}
                  onChange={e => setFormData({...formData, experience: e.target.value})}
                ></textarea>
              </div>
            </label>
          </div>

          <button type="submit" className="w-full bg-gold hover:bg-gold/90 text-navy font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-gold/20 transition-all active:scale-95 mt-2">
            <span>Continuar</span>
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
