import { useState } from 'react';
import { useStore, Champion } from '../../store/useStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import ImageUploader from '../../components/ImageUploader';

export default function ManageChampions() {
  const { champions, addChampion, deleteChampion } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Champion>>({
    name: '', title: '', color: '', weight: '', dob: '', sire: '', dam: '', grandsire: '', images: ['']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addChampion({
      ...formData,
      id: Date.now().toString(),
      images: formData.images || ['']
    } as Champion);
    setIsAdding(false);
    setFormData({ name: '', title: '', color: '', weight: '', dob: '', sire: '', dam: '', grandsire: '', images: [''] });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestionar Campeones</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-navy text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-navy/90"
        >
          <Plus size={20} />
          <span>Nuevo Campeón</span>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 grid grid-cols-2 gap-4">
          <div className="col-span-2"><h2 className="text-xl font-bold mb-4">Añadir Campeón</h2></div>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Nombre</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </label>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Título</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Color</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Peso</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Fecha de Nacimiento</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Padre (Sire)</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.sire} onChange={e => setFormData({...formData, sire: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Madre (Dam)</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.dam} onChange={e => setFormData({...formData, dam: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Abuelo Paterno</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.grandsire} onChange={e => setFormData({...formData, grandsire: e.target.value})} />
          </label>

          <div className="col-span-2">
            <span className="text-sm font-medium">Imagen Principal</span>
            <ImageUploader onUpload={(base64) => setFormData({ ...formData, images: [base64] })} />
            {formData.images?.[0] && (
              <img src={formData.images[0]} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg" />
            )}
          </div>

          <div className="col-span-2 flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90">Guardar</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-medium text-gray-500">Imagen</th>
              <th className="p-4 font-medium text-gray-500">Nombre</th>
              <th className="p-4 font-medium text-gray-500">Título</th>
              <th className="p-4 font-medium text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {champions.map(champion => (
              <tr key={champion.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4">
                  <img src={champion.images[0]} alt={champion.name} className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="p-4 font-medium">{champion.name}</td>
                <td className="p-4 text-sm text-gray-500">{champion.title}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
                    <button onClick={() => deleteChampion(champion.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
