import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: any;
  image: string;
  isAvailable: boolean;
  isFeatured: boolean;
  tags: string[];
}

export default function MenuManager() {
  const { adminInfo } = useAdminStore();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    isAvailable: true,
    isFeatured: false,
    tags: []
  });

  const headers = { Authorization: `Bearer ${adminInfo?.token}` };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuRes, catRes] = await Promise.all([
        axios.get('http://localhost:5000/api/menu'),
        axios.get('http://localhost:5000/api/categories')
      ]);
      setItems(menuRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price.toString(),
        category: item.category?._id || item.category,
        image: item.image,
        isAvailable: item.isAvailable,
        isFeatured: item.isFeatured || false,
        tags: item.tags || []
      });
    } else {
      setEditingItem(null);
      setFormData({ name: '', description: '', price: '0', category: categories[0]?._id || '', image: '', isAvailable: true, isFeatured: false, tags: [] });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    try {
      const res = await axios.post('http://localhost:5000/api/upload', data, {
        headers: {
          ...headers,
          'Content-Type': 'multipart/form-data'
        }
      });
      setFormData({ ...formData, image: `http://localhost:5000${res.data}` });
    } catch (err) {
      console.error('Image upload failed', err);
      alert('Image upload failed');
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        price: Number(formData.price)
      };

      if (editingItem) {
        await axios.put(`http://localhost:5000/api/menu/${editingItem._id}`, payload, { headers });
      } else {
        await axios.post('http://localhost:5000/api/menu', payload, { headers });
      }
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error(error);
      alert('Failed to save menu item');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`http://localhost:5000/api/menu/${id}`, { headers });
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) return <div className="p-8">Loading menu data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">MENU MANAGER</h1>
          <p className="text-neutral-500">Add, edit, or remove menu items instantly.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-vibrant-orange text-deep-charcoal px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg"
        >
          <Plus size={20} />
          Add Item
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-500 text-sm">
              <th className="p-4 font-medium">Image</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item: any) => (
              <tr key={item._id} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                <td className="p-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{item.name}</span>
                    {item.isFeatured && <span className="text-yellow-500" title="Featured on Homepage">⭐</span>}
                  </div>
                </td>
                <td className="p-4 text-neutral-500">{item.category?.name || 'Uncategorized'}</td>
                <td className="p-4 text-deep-charcoal font-bold">${item.price}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => handleOpenModal(item)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors inline-block">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors inline-block">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">No menu items found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900">{editingItem ? 'Edit Item' : 'New Menu Item'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-black transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-sm font-medium text-neutral-700">Item Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
                </div>
                <div className="space-y-2 col-span-2 md:col-span-1">
                  <label className="text-sm font-medium text-neutral-700">Price ($)</label>
                  <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Category</label>
                <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900">
                  <option value="">Select a category</option>
                  {categories.map((c: any) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium block text-neutral-700">Menu Image</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-golden-yellow/20 file:text-golden-yellow hover:file:bg-golden-yellow/30" />
                {formData.image && <img src={formData.image} alt="Preview" className="h-20 mt-2 rounded-lg object-cover border border-neutral-200" />}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 h-24 text-neutral-900" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={formData.isAvailable} onChange={e => setFormData({...formData, isAvailable: e.target.checked})} className="w-5 h-5 rounded border-neutral-300 text-vibrant-orange focus:ring-vibrant-orange" />
                  <span className="font-medium text-neutral-700">Item is available for ordering</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-4 rounded-2xl bg-vibrant-orange/5 border border-vibrant-orange/10 hover:bg-vibrant-orange/10 transition-colors">
                  <input type="checkbox" checked={formData.isFeatured} onChange={e => setFormData({...formData, isFeatured: e.target.checked})} className="w-6 h-6 rounded-lg border-neutral-300 text-vibrant-orange focus:ring-vibrant-orange" />
                  <div>
                    <span className="font-bold text-deep-charcoal block">Feature on Homepage ⭐</span>
                    <span className="text-xs text-neutral-500">Enable this to show this dish in the "Featured Dishes" section on the home page.</span>
                  </div>
                </label>
              </div>
              <button type="submit" disabled={submitting} className="w-full bg-vibrant-orange text-deep-charcoal font-bold text-lg py-4 rounded-xl mt-6 flex items-center justify-center gap-2">
                {submitting ? <Loader2 className="animate-spin" /> : (editingItem ? 'Save Changes' : 'Create Item')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
