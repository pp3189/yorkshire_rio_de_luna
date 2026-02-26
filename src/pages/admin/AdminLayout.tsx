import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Dog, Trophy, ShoppingBag, LogOut, Menu, X } from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-[#560f17] text-white flex flex-col z-40 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gold font-serif">RiodeLuna</h2>
            <p className="text-xs text-white/50 uppercase tracking-widest mt-1">Admin Panel</p>
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="md:hidden text-white/70 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <AdminLink to="/admin" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname === '/admin'} />
          <AdminLink to="/admin/puppies" icon={<Dog size={20} />} label="Cachorros" active={location.pathname === '/admin/puppies'} />
          <AdminLink to="/admin/champions" icon={<Trophy size={20} />} label="Campeones" active={location.pathname === '/admin/champions'} />
          <AdminLink to="/admin/store" icon={<ShoppingBag size={20} />} label="Tienda" active={location.pathname === '/admin/store'} />
        </nav>
        <div className="p-4 border-t border-white/10">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Volver al sitio</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <header className="md:hidden bg-white shadow-sm p-4 flex items-center">
          <button onClick={() => setIsMenuOpen(true)} className="text-gray-600">
            <Menu size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-800 ml-4">Admin</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function AdminLink({ to, icon, label, active }: { to: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link 
      to={to} 
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-gold text-navy font-bold' : 'text-white/70 hover:bg-white/5 hover:text-white font-medium'}`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
