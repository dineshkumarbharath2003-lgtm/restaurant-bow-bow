import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Save, Plus, Image as ImageIcon, Upload, X } from 'lucide-react';

interface ContentKey {
  key: string;
  label: string;
  default: string;
  isImage?: boolean;
}

export default function ContentManager() {
  const { adminInfo } = useAdminStore();
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [newKeyIsImage, setNewKeyIsImage] = useState(false);

  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const REQUIRED_KEYS: ContentKey[] = [
    { key: 'featured_dishes_title', label: 'Featured Dishes Main Title', default: 'Featured Dishes' },
    { key: 'featured_dishes_subtitle', label: 'Featured Dishes Small Headline', default: 'Taste the Mess' },
    { key: 'marquee_text', label: 'Marquee Scrolling Text', default: 'Welcome to BOW-BOW • Freshness in every bite' },
    { key: 'hero_title_1', label: 'Hero Title Line 1', default: 'Messy.' },
    { key: 'hero_title_2', label: 'Hero Title Line 2', default: 'Tasty.' },
    { key: 'hero_title_3', label: 'Hero Title Line 3', default: 'Unforgettable.' },
    { key: 'hero_subtitle', label: 'Hero Subtitle (Bubble)', default: 'A Premium Dining Experience' },
    { key: 'hero_background', label: 'Hero Background Image', default: '', isImage: true },
    { key: 'about_image', label: 'About Page Image', default: '', isImage: true },
    { key: 'contact_image', label: 'Contact Page Image', default: '', isImage: true }
  ];

  const headers = { Authorization: `Bearer ${adminInfo?.token}` };

  const fetchContent = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/content');
      const mergedContent = { ...res.data };
      REQUIRED_KEYS.forEach(rk => {
        if (!(rk.key in mergedContent)) {
          mergedContent[rk.key] = rk.default;
        }
      });
      setContent(mergedContent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleImageUpload = async (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingKey(key);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
          ...headers,
          'Content-Type': 'multipart/form-data'
        }
      });
      const imageUrl = `http://localhost:5000${res.data}`;
      setContent(prev => ({ ...prev, [key]: imageUrl }));
      await axios.put(`http://localhost:5000/api/content/${key}`, { value: imageUrl, type: 'image' }, { headers });
    } catch (error) {
      console.error('Image upload failed', error);
      alert('Image upload failed');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleUpdate = async (key: string, value: string, isImage: boolean = false) => {
    setSavingKey(key);
    try {
      await axios.put(`http://localhost:5000/api/content/${key}`, { value, type: isImage ? 'image' : 'text' }, { headers });
      setContent(prev => ({ ...prev, [key]: value }));
    } catch (error) {
      console.error(error);
      alert('Failed to update content');
    } finally {
      setSavingKey(null);
    }
  };

  const handleAddNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey || (!newValue && !newKeyIsImage)) return;
    
    setSavingKey('new');
    try {
      const type = newKeyIsImage ? 'image' : 'text';
      await axios.put(`http://localhost:5000/api/content/${newKey}`, { value: newValue, type }, { headers });
      setContent(prev => ({ ...prev, [newKey]: newValue }));
      setNewKey('');
      setNewValue('');
      setNewKeyIsImage(false);
    } catch (error) {
      console.error(error);
      alert('Failed to add new content key');
    } finally {
      setSavingKey(null);
    }
  };

  const isImageKey = (key: string) => {
    return REQUIRED_KEYS.find(rk => rk.key === key)?.isImage || false;
  };

  if (loading) return <div className="p-8">Loading CMS data...</div>;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">CMS & CONTENT</h1>
        <p className="text-neutral-500">Manage all dynamic text strings and variables used across the website.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
        <h2 className="text-lg font-bold text-deep-charcoal mb-4">Add New Content Key</h2>
        <form onSubmit={handleAddNew} className="flex gap-4 items-end flex-wrap">
          <div className="flex-1 min-w-[200px] space-y-1">
            <label className="text-sm font-medium text-neutral-500">Unique Key (e.g., homepage_title)</label>
            <input required value={newKey} onChange={e => setNewKey(e.target.value)} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3" />
          </div>
          <div className="flex-[2] min-w-[200px] space-y-1">
            <label className="text-sm font-medium text-neutral-500">Value (Text / URL)</label>
            <input required value={newValue} onChange={e => setNewValue(e.target.value)} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={newKeyIsImage} onChange={e => setNewKeyIsImage(e.target.checked)} className="w-5 h-5 rounded border-neutral-300 text-vibrant-orange" />
            <span className="text-sm font-medium text-neutral-700">Is Image?</span>
          </label>
          <button type="submit" disabled={savingKey === 'new'} className="bg-deep-charcoal text-white hover:bg-neutral-800 px-6 py-3 rounded-xl font-medium transition-colors h-[50px] flex items-center justify-center min-w-[120px]">
            {savingKey === 'new' ? 'Saving...' : <><Plus size={18} className="mr-2" /> Add Key</>}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {Object.entries(content).map(([key, value]) => {
          const isImage = isImageKey(key);
          const requiredKey = REQUIRED_KEYS.find(rk => rk.key === key);
          
          return (
            <div key={key} className="bg-white p-6 rounded-2xl flex flex-col gap-3 shadow-sm border border-neutral-100 transition-all focus-within:ring-2 focus-within:ring-vibrant-orange focus-within:border-transparent">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs font-bold bg-neutral-100 text-neutral-600 px-3 py-1 rounded-md">{key}</span>
                {requiredKey && (
                  <span className="text-[10px] uppercase tracking-wider font-bold text-vibrant-orange bg-vibrant-orange/10 px-2 py-0.5 rounded flex items-center gap-1">
                    {requiredKey.isImage && <ImageIcon size={12} />}
                    {requiredKey.label}
                  </span>
                )}
              </div>
              
              {isImage ? (
                <div className="space-y-3">
                  <div className="flex gap-4 items-start">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-neutral-700 block mb-2">Image URL</label>
                      <input 
                        value={value as string} 
                        onChange={(e) => setContent({ ...content, [key]: e.target.value })} 
                        className="w-full min-h-[50px] bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3"
                        placeholder="Enter image URL or upload below"
                      />
                    </div>
                    <button
                      onClick={() => handleUpdate(key, content[key] as string, true)}
                      disabled={savingKey === key}
                      className="bg-vibrant-orange text-deep-charcoal font-bold rounded-xl px-6 py-3 shrink-0 flex items-center gap-2 hover:bg-orange-600 transition-colors h-[50px] mt-6 disabled:opacity-50"
                    >
                      <Save size={18} />
                      {savingKey === key ? 'Saving...' : 'Update'}
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer bg-deep-charcoal text-white px-4 py-2 rounded-xl hover:bg-neutral-800 transition-colors">
                      <Upload size={18} />
                      <span className="text-sm font-medium">Upload New Image</span>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleImageUpload(key, e)}
                        className="hidden"
                        disabled={uploadingKey === key}
                      />
                    </label>
                    {uploadingKey === key && <span className="text-sm text-neutral-500">Uploading...</span>}
                    
                    {value && (
                      <div className="relative">
                        <img src={value as string} alt="Preview" className="h-20 w-auto rounded-lg object-cover border border-neutral-200" />
                        <button
                          onClick={() => {
                            setContent(prev => ({ ...prev, [key]: '' }));
                            handleUpdate(key, '', true);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex gap-4 text-start items-start">
                  <textarea
                    value={value as string}
                    onChange={(e) => setContent({ ...content, [key]: e.target.value })}
                    className="w-full min-h-[60px] bg-neutral-50 flex-1 border border-neutral-200 rounded-xl px-4 py-3"
                  />
                  <button
                    onClick={() => handleUpdate(key, content[key] as string, false)}
                    disabled={savingKey === key}
                    className="bg-vibrant-orange text-deep-charcoal font-bold rounded-xl px-6 py-3 shrink-0 flex items-center gap-2 hover:bg-orange-600 transition-colors h-[50px] mt-1 disabled:opacity-50"
                  >
                    <Save size={18} />
                    {savingKey === key ? 'Saving...' : 'Update'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
