import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export default function OfferManager() {
  const { adminInfo } = useAdminStore();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountInfo: '',
    validUntil: '',
    image: '',
    isActive: true
  });

  const headers = { Authorization: `Bearer ${adminInfo?.token}` };

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:5000/api/offers', { headers });
      setOffers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleOpenModal = (item: any = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        discountInfo: item.discountInfo,
        validUntil: new Date(item.validUntil).toISOString().split('T')[0],
        image: item.image || '',
        isActive: item.isActive
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        description: '',
        discountInfo: '',
        validUntil: new Date().toISOString().split('T')[0],
        image: '',
        isActive: true
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(`http://localhost:5000/api/offers/${editingItem._id}`, formData, { headers });
      } else {
        await axios.post('http://localhost:5000/api/offers', formData, { headers });
      }
      setIsModalOpen(false);
      fetchOffers();
    } catch (error) {
      console.error(error);
      alert('Failed to save offer');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      try {
        await axios.delete(`http://localhost:5000/api/offers/${id}`, { headers });
        fetchOffers();
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) return <div className="p-8">Loading offers...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">OFFERS & PROMOTIONS</h1>
          <p className="text-neutral-500">Create seasonal deals and manage banners.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-vibrant-orange text-deep-charcoal px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg"
        >
          <Plus size={20} />
          Create Offer
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-500 text-sm">
              <th className="p-4 font-medium">Offer Title</th>
              <th className="p-4 font-medium">Discount Info</th>
              <th className="p-4 font-medium">Valid Until</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offer: any) => (
              <tr key={offer._id} className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors">
                <td className="p-4 font-medium leading-tight">
                  <span className="block font-bold text-deep-charcoal">{offer.title}</span>
                </td>
                <td className="p-4 text-vibrant-orange font-bold text-sm">{offer.discountInfo}</td>
                <td className="p-4 font-mono text-sm text-neutral-500">{new Date(offer.validUntil).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${offer.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {offer.isActive ? 'Active' : 'Expired/Hidden'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => handleOpenModal(offer)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors inline-block">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(offer._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors inline-block">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {offers.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-neutral-500">No active offers or promotions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900">{editingItem ? 'Edit Offer' : 'New Offer'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-black transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-700">Offer Title</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Discount Deal Text (e.g. 20% OFF)</label>
                  <input required value={formData.discountInfo} onChange={e => setFormData({...formData, discountInfo: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700">Valid Until (Date)</label>
                  <input required type="date" value={formData.validUntil} onChange={e => setFormData({...formData, validUntil: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900" />
                </div>
              </div>

              {/* Image and Description removed for simplification */}


              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.checked})} className="w-5 h-5 rounded border-neutral-300 text-vibrant-orange focus:ring-vibrant-orange" />
                <span className="font-medium text-neutral-700">Offer is live and visible on Homepage</span>
              </label>

              <button type="submit" className="w-full bg-vibrant-orange text-deep-charcoal font-bold text-lg py-4 rounded-xl mt-6">
                {editingItem ? 'Save Changes' : 'Create Offer'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
