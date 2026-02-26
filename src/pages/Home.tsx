import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Award, CheckCircle2, Diamond, ShieldCheck } from 'lucide-react';

export default function Home() {
  const { puppies, champions } = useStore();
  const availablePuppies = puppies.filter(p => p.status === 'Disponible');

  return (
    <div className="pb-24 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 flex items-center bg-white/95 backdrop-blur-md px-6 py-4 justify-between border-b border-gold/10 md:hidden">
        <div className="flex items-center">
          <div className="flex flex-col">
            {/* REEMPLAZA EL TEXTO POR TU LOGO USANDO UNA ETIQUETA IMG COMO ESTA:
                <img src="/tu-logo.png" alt="RiodeLuna" className="h-10 w-auto" />
            */}
            <h2 className="font-serif text-xl font-bold leading-none tracking-tight text-navy">RiodeLuna</h2>
            <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold">Yorkshires</span>
          </div>
        </div>
        <div className="flex items-center">
          <Link to="/admin" className="bg-gold text-white px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-sm hover:bg-navy transition-colors">
            Admin
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuATrutsfiT7CVIE-2sgGj5rZ_i6JmDujkE6-H1PnEccvHbP3XdxMKupQTpD02jL9LuSjZf0-rTPmvJHvF5-kq7-jzGQs2yb1jHsLelqUjN508JntErzIOAqHkNqfiNfXUkGmuFOs1OkuQGRsQ4p_XXilTgwVLybi6xSiHgWS9moXDp3YAq3YmdPmskN90oA_LOwzEm3_YYQhHZTp69vhG3HcxB2QwPpbTn0dXEiYBB1hQ1tdX0Q4J5JUkx1s3jw-mabkIxs1MIALbWW" 
            alt="Yorkshire Terrier" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/80 md:bg-gradient-to-r md:from-navy/90 md:via-navy/50 md:to-transparent"></div>
        </div>
        <div className="relative h-full flex flex-col items-center md:items-start justify-end md:justify-center pb-24 md:pb-0 px-8 md:px-20 text-center md:text-left">
          <span className="text-white/90 uppercase tracking-[0.4em] text-[10px] md:text-xs font-medium mb-4">Alta Alcurnia & Linaje</span>
          <h1 className="font-serif text-5xl md:text-7xl text-gold font-bold leading-tight mb-4 drop-shadow-sm">
            Criadero <br /> RiodeLuna
          </h1>
          <div className="h-1 w-12 md:w-20 bg-gold/60 mb-8"></div>
          <p className="text-white/90 text-sm md:text-lg max-w-[300px] md:max-w-[500px] leading-relaxed font-light mb-8">
            La excelencia en Yorkshire Terriers, criados con amor, elegancia y los más altos estándares. Registrados en la FCM.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/puppies" className="bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold py-4 px-12 rounded-full transition-all tracking-widest text-xs uppercase hover:bg-gold hover:border-gold text-center">
              Explorar Camadas
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-cream py-24 px-8 text-center relative">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <Award className="text-gold mb-6" size={40} />
          <h2 className="font-serif text-3xl md:text-5xl text-navy font-bold mb-4">RiodeLuna</h2>
          <p className="text-[10px] md:text-xs uppercase tracking-widest text-gold font-bold mb-12">
            ÚNICO EN PUEBLA registrado en la Federación Canófila Mexicana y en Federación Cinológica Internacional
          </p>
          
          <div className="space-y-6 text-navy/80 leading-relaxed font-light text-sm md:text-lg mb-12 max-w-2xl">
            <p>
              Aquí encontrarás fotos de nuestros yorkies, criados con cariño, respeto y mucho Amor.
            </p>
            <p>
              Una crianza profesional enfocada en la calidad y norma racial del Yorkshire terrier, aportando ejemplares de excelente calidad y competitividad, sanos y hermosos.
            </p>
            <p className="italic font-medium text-navy text-base md:text-xl">
              Una raza de Sublime Belleza, Gran Inteligencia, Porte y Elegancia, Compañeros fieles y Amorosos.
            </p>
            <p className="font-serif text-xl md:text-3xl text-gold mt-8">
              Una vez que tocan nuestras vidas....<br />
              Imposible vivir sin ellos !!!!!!
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 mb-12">
            <div className="h-px w-16 bg-gold/50 mb-2"></div>
            <span className="font-serif text-2xl text-navy font-bold">Dra Claudia Macías</span>
          </div>

          <div className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            {/* REEMPLAZA ESTA URL CON EL ENLACE REAL DE TU FOTO (Ej. subiéndola a Imgur o poniéndola en la carpeta public) */}
            <img 
              src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" 
              alt="Dra Claudia Macías con sus Yorkshire Terriers" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Champions */}
      <section className="py-24 px-8 bg-[#560f17] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center md:text-left">
            <span className="text-gold uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold mb-2 block">Legado de Campeones</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Nuestros Ejemplares</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {champions.map(champion => (
              <div key={champion.id} className="relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-gold/50 transition-colors p-1">
                <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 rounded-3xl transition-all duration-300 transform group-hover:scale-105"></div>
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <div className="relative aspect-[3/4]">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={champion.images[0]} alt={champion.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="text-gold" size={20} />
                      <span className="bg-gold text-navy text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">MultiCh.</span>
                    </div>
                    <h4 className="font-serif text-2xl md:text-3xl text-white mb-1">{champion.name}</h4>
                    <p className="text-gold text-xs md:text-sm uppercase tracking-widest mt-1">{champion.title}</p>
                    <Link to={`/champions/${champion.id}`} className="mt-6 inline-block text-[10px] md:text-xs uppercase tracking-widest font-bold text-white border-b border-gold pb-1 hover:text-gold transition-colors">Ver Perfil</Link>
                  </div>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-24 px-8 bg-background-light">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl text-navy font-bold mb-16 text-center">Excelencia en los Detalles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="size-20 rounded-full border-2 border-gold/20 flex items-center justify-center shrink-0 bg-gold/5">
                <Diamond className="text-gold" size={32} />
              </div>
              <div>
                <h5 className="font-serif text-xl font-bold text-navy mb-4">Proporciones</h5>
                <p className="text-navy/60 text-base leading-relaxed">Estructura compacta y cuadrada, con una línea dorsal nivelada que refleja el estándar internacional.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="size-20 rounded-full border-2 border-gold/20 flex items-center justify-center shrink-0 bg-gold/5">
                <CheckCircle2 className="text-gold" size={32} />
              </div>
              <div>
                <h5 className="font-serif text-xl font-bold text-navy mb-4">Manto Sedoso</h5>
                <p className="text-navy/60 text-base leading-relaxed">Textura de seda pura, color azul acero oscuro y un fuego intenso perfectamente distribuido.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="size-20 rounded-full border-2 border-gold/20 flex items-center justify-center shrink-0 bg-gold/5">
                <ShieldCheck className="text-gold" size={32} />
              </div>
              <div>
                <h5 className="font-serif text-xl font-bold text-navy mb-4">Salud Garantizada</h5>
                <p className="text-navy/60 text-base leading-relaxed">Nuestros ejemplares cuentan con todos los controles genéticos y sanitarios requeridos por la FCM.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
