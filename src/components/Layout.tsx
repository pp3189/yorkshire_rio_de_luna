import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Dog, Trophy, ShoppingBag, BookOpen, MessageCircle } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light">
      {/* Desktop Top Navigation */}
      <header className="hidden md:flex sticky top-0 w-full bg-white/95 backdrop-blur-md border-b border-gold/10 py-4 px-8 z-50 items-center justify-between shadow-sm">
        <Link to="/" className="flex flex-col">
          {/* REEMPLAZA EL TEXTO POR TU LOGO USANDO UNA ETIQUETA IMG COMO ESTA:
              <img src="/tu-logo.png" alt="RiodeLuna" className="h-10 w-auto" />
          */}
          <h2 className="text-navy font-serif text-2xl font-bold leading-none tracking-tight">RiodeLuna</h2>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">Yorkshires</span>
        </Link>
        <nav className="flex items-center gap-6 lg:gap-8">
          <DesktopTopNavItem to="/" label="Inicio" active={location.pathname === '/'} />
          <DesktopTopNavItem to="/puppies" label="Cachorros" active={location.pathname === '/puppies'} />
          <DesktopTopNavItem to="/champions" label="Campeones" active={location.pathname === '/champions'} />
          <DesktopTopNavItem to="/store" label="Tienda" active={location.pathname === '/store'} />
          <DesktopTopNavItem to="/guide" label="Guía" active={location.pathname === '/guide'} />
          <Link to="/admin" className="bg-gold text-white px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-sm hover:bg-navy transition-colors ml-2">
            Admin
          </Link>
        </nav>
      </header>

      <main className="flex-1 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/522222389619" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-8 right-4 md:right-8 bg-gold text-navy px-5 py-3 rounded-full shadow-xl z-50 hover:bg-navy hover:text-gold transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 border border-gold/20"
        aria-label="Contactar para ventas"
      >
        <span className="font-bold text-sm tracking-wide uppercase hidden sm:inline">Adquiere tu Yorkie</span>
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      </a>
      
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 flex justify-around items-center py-3 px-2 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <MobileNavItem to="/" icon={<Home size={24} />} label="Inicio" active={location.pathname === '/'} />
        <MobileNavItem to="/puppies" icon={<Dog size={24} />} label="Cachorros" active={location.pathname === '/puppies'} />
        <MobileNavItem to="/champions" icon={<Trophy size={24} />} label="Campeones" active={location.pathname === '/champions'} />
        <MobileNavItem to="/store" icon={<ShoppingBag size={24} />} label="Tienda" active={location.pathname === '/store'} />
        <MobileNavItem to="/guide" icon={<BookOpen size={24} />} label="Guía" active={location.pathname === '/guide'} />
      </nav>
    </div>
  );
}

function MobileNavItem({ to, icon, label, active }: { to: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link to={to} className={`flex flex-col items-center gap-1 ${active ? 'text-gold' : 'text-slate-400'}`}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </Link>
  );
}

function DesktopTopNavItem({ to, label, active }: { to: string, label: string, active: boolean }) {
  return (
    <Link to={to} className={`text-sm uppercase tracking-widest font-bold transition-colors ${active ? 'text-gold border-b-2 border-gold pb-1' : 'text-navy/70 hover:text-navy'}`}>
      {label}
    </Link>
  );
}
