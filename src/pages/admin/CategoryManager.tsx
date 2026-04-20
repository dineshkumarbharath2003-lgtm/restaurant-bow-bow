import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export default function CategoryManager() {
  const { adminInfo } = useAdminStore();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    isActive: true,
    order: 0
  });

  const headers = { Authorization: `Bearer ${adminInfo?.token}` };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:5000/api/categories', { headers });
      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ name: item.name, isActive: item.isActive, order: item.order });
    } else {
      setEditingItem(null);
      setFormData({ name: '', isActive: true, order: 0 });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/categories/${editingItem._id}`, formData, { headers });
      } else {
        await axios.post('http://localhost:5000/api/categories', formData, { headers });
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (error) {
      console.error(error);
      alert('Failed to save category');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`, { headers });
        fetchCategories();
      } catch (error) {
        console.error(error);
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div className="p-8">Loading categories...</div>;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">CATEGORY MANAGER</h1>
          <p className="text-neutral-500">Organize and toggle visibility for menu categories.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-vibrant-orange text-deep-charcoal px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg"
        >
          <Plus size={20} />
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-500 text-sm">
              <th className="p-4 font-medium">Order Rank</th>
              <th className="p-4 font-medium">Category Name</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat: any) => (
              <tr key={cat._id} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                <td className="p-4 font-bold text-neutral-400">#{cat.order}</td>
                <td className="p-4 font-medium">{cat.name}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${cat.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {cat.isActive ? 'Active' : 'Hidden'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => handleOpenModal(cat)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors inline-block">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(cat._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors inline-block">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-neutral-500">No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900">{editingItem ? 'Edit Category' : 'New Category'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-black transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Category Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Display Rank (Order)</label>
                <input required type="number" value={formData.order} onChange={e => setFormData({...formData, order: Number(e.target.value)})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-5 h-5 rounded border-neutral-300 text-vibrant-orange focus:ring-vibrant-orange" />
                  <span className="font-medium text-neutral-700">Category is visible to customers</span>
                </label>
              </div>

              <button type="submit" className="w-full bg-vibrant-orange text-deep-charcoal font-bold text-lg py-4 rounded-xl mt-6">
                {editingItem ? 'Save Changes' : 'Create Category'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
