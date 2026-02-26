import { useState } from 'react';
import { useStore, StoreItem } from '../../store/useStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import ImageUploader from '../../components/ImageUploader';

export default function ManageStore() {
  const { storeItems, addStoreItem, deleteStoreItem } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<StoreItem>>({
    name: '', category: 'Accesorios', price: 0, image: '', badge: '', description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStoreItem({
      ...formData,
      id: Date.now().toString(),
      price: Number(formData.price)
    } as StoreItem);
    setIsAdding(false);
    setFormData({ name: '', category: 'Accesorios', price: 0, image: '', badge: '', description: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestionar Tienda</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-navy text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-navy/90"
        >
          <Plus size={20} />
          <span>Nuevo Artículo</span>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 grid grid-cols-2 gap-4">
          <div className="col-span-2"><h2 className="text-xl font-bold mb-4">Añadir Artículo</h2></div>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Nombre</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </label>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Categoría</span>
            <select className="border rounded-lg p-2" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
              <option value="Higiene">Higiene</option>
              <option value="Descanso">Descanso</option>
              <option value="Paseo">Paseo</option>
              <option value="Juguetes">Juguetes</option>
              <option value="Accesorios">Accesorios</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Precio ($)</span>
            <input required type="number" step="0.01" className="border rounded-lg p-2" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Etiqueta (Opcional)</span>
            <input type="text" className="border rounded-lg p-2" value={formData.badge} onChange={e => setFormData({...formData, badge: e.target.value})} placeholder="Ej. Artesanal" />
          </label>

          <div className="col-span-2">
            <span className="text-sm font-medium">Imagen</span>
            <ImageUploader onUpload={(base64) => setFormData({ ...formData, image: base64 })} />
            {formData.image && (
              <img src={formData.image} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg" />
            )}
          </div>

          <label className="flex flex-col gap-1 col-span-2">
            <span className="text-sm font-medium">Descripción (Opcional)</span>
            <textarea className="border rounded-lg p-2 min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </label>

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
              <th className="p-4 font-medium text-gray-500">Categoría</th>
              <th className="p-4 font-medium text-gray-500">Precio</th>
              <th className="p-4 font-medium text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {storeItems.map(item => (
              <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-sm text-gray-500">{item.category}</td>
                <td className="p-4 font-medium text-gold">${item.price.toFixed(2)}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
                    <button onClick={() => deleteStoreItem(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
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
