import { useState } from 'react';
import { useStore, Puppy } from '../../store/useStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import ImageUploader from '../../components/ImageUploader';

export default function ManagePuppies() {
  const { puppies, addPuppy, updatePuppy, deletePuppy } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingPuppy, setEditingPuppy] = useState<Puppy | null>(null);
  const [formData, setFormData] = useState<Partial<Puppy>>({
    name: '', gender: 'Macho', color: '', dob: '', weightEst: '', status: 'Disponible', images: [''], description: ''
  });

  const handleEditClick = (puppy: Puppy) => {
    setEditingPuppy(puppy);
    setFormData(puppy);
    setIsAdding(false); // Close add form if open
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingPuppy(null);
    setFormData({ name: '', gender: 'Macho', color: '', dob: '', weightEst: '', status: 'Disponible', images: [''], description: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPuppy) {
      updatePuppy(editingPuppy.id, formData);
    } else {
      addPuppy({
        ...formData,
        id: Date.now().toString(),
        images: formData.images || ['']
      } as Puppy);
    }
    handleCancel();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestionar Cachorros</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-navy text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-navy/90"
        >
          <Plus size={20} />
          <span>Nuevo Cachorro</span>
        </button>
      </div>

      {(isAdding || editingPuppy) && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm mb-8 grid grid-cols-2 gap-4">
          <div className="col-span-2"><h2 className="text-xl font-bold mb-4">{editingPuppy ? 'Editar' : 'Añadir'} Cachorro</h2></div>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Nombre</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </label>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Género</span>
            <select className="border rounded-lg p-2" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as 'Macho' | 'Hembra'})}>
              <option value="Macho">Macho</option>
              <option value="Hembra">Hembra</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Color</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Fecha de Nacimiento</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Peso Estimado</span>
            <input required type="text" className="border rounded-lg p-2" value={formData.weightEst} onChange={e => setFormData({...formData, weightEst: e.target.value})} />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Estado</span>
            <select className="border rounded-lg p-2" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as 'Disponible' | 'Reservado' | 'Vendido'})}>
              <option value="Disponible">Disponible</option>
              <option value="Reservado">Reservado</option>
              <option value="Vendido">Vendido</option>
            </select>
          </label>

          <div className="col-span-2">
            <span className="text-sm font-medium">Imagen Principal</span>
            <ImageUploader onUpload={(base64) => setFormData({ ...formData, images: [base64] })} />
            {formData.images?.[0] && (
              <img src={formData.images[0]} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-lg" />
            )}
          </div>

          <label className="flex flex-col gap-1 col-span-2">
            <span className="text-sm font-medium">Descripción</span>
            <textarea required className="border rounded-lg p-2 min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </label>

          <div className="col-span-2 flex justify-end gap-2 mt-4">
            <button type="button" onClick={handleCancel} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancelar</button>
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
              <th className="p-4 font-medium text-gray-500">Género</th>
              <th className="p-4 font-medium text-gray-500">Estado</th>
              <th className="p-4 font-medium text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {puppies.map(puppy => (
              <tr key={puppy.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4">
                  <img src={puppy.images[0]} alt={puppy.name} className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="p-4 font-medium">{puppy.name}</td>
                <td className="p-4">{puppy.gender}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    puppy.status === 'Disponible' ? 'bg-green-100 text-green-800' : 
                    puppy.status === 'Reservado' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {puppy.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button onClick={() => handleEditClick(puppy)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
                    <button onClick={() => deletePuppy(puppy.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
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
