import { useStore } from '../../store/useStore';
import { Dog, Trophy, ShoppingBag } from 'lucide-react';

export default function Dashboard() {
  const { puppies, champions, storeItems } = useStore();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Cachorros" 
          value={puppies.length} 
          icon={<Dog size={24} className="text-blue-600" />} 
          color="bg-blue-100" 
        />
        <StatCard 
          title="Campeones" 
          value={champions.length} 
          icon={<Trophy size={24} className="text-yellow-600" />} 
          color="bg-yellow-100" 
        />
        <StatCard 
          title="Artículos en Tienda" 
          value={storeItems.length} 
          icon={<ShoppingBag size={24} className="text-green-600" />} 
          color="bg-green-100" 
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string, value: number, icon: React.ReactNode, color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
