import React, { useState, useEffect, useRef } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Plus, Trash2, X } from 'lucide-react';
import clsx from 'clsx';

const ManageGallery = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'Wedding', isActive: true });
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const categories = ['All', 'Wedding', 'Corporate', 'Birthday', 'Concert', 'Private', 'Cultural'];

  useEffect(() => { fetchGallery(); }, []);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await api.get('/gallery?limit=50');
      setItems(res.data.data.data);
    } catch { toast.error('Failed to fetch gallery'); }
    finally { setLoading(false); }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!imageFile) return toast.error('Please select an image');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', imageFile);
      const up = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      await api.post('/gallery', { ...form, imageUrl: up.data.data.url, cloudinaryPublicId: up.data.data.public_id });
      toast.success('Image added to gallery!');
      setShowModal(false);
      setImageFile(null);
      setForm({ title: '', category: 'Wedding', isActive: true });
      fetchGallery();
    } catch (err) { toast.error(err.response?.data?.message || 'Upload failed'); }
    finally { setUploading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this gallery item?')) return;
    try { await api.delete(`/gallery/${id}`); toast.success('Deleted'); fetchGallery(); }
    catch { toast.error('Failed to delete'); }
  };

  const filtered = categoryFilter === 'All' ? items : items.filter(i => i.category === categoryFilter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-white mb-1">Manage Gallery</h1><p className="text-white/50 text-sm">Upload and organize your event photos.</p></div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-5 py-2.5 bg-[#C1121F] hover:bg-[#a00f1a] rounded-lg text-white font-medium transition-colors"><Plus size={18}/> Upload Photo</button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button key={cat} onClick={() => setCategoryFilter(cat)} className={clsx("px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors", categoryFilter === cat ? "bg-[#C1121F] text-white" : "bg-white/5 text-white/60 hover:bg-white/10")}>{cat}</button>
        ))}
      </div>

      {loading ? (<div className="text-center py-16 text-white/40">Loading gallery...</div>) :
        filtered.length === 0 ? (<div className="admin-glass-panel text-center py-16 text-white/40">No images found.</div>) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(item => (
            <div key={item._id} className="group relative rounded-xl overflow-hidden aspect-square bg-black/30">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                <div className="flex justify-end"><button onClick={() => handleDelete(item._id)} className="w-8 h-8 rounded-full bg-[#C1121F]/80 hover:bg-[#C1121F] flex items-center justify-center text-white transition-colors"><Trash2 size={14}/></button></div>
                <div><p className="text-white text-xs font-medium truncate">{item.title}</p><span className="text-[10px] text-white/60">{item.category}</span></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="admin-glass-panel p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Upload Gallery Image</h2>
              <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white"><X size={22}/></button>
            </div>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Image *</label>
                <div onClick={() => fileRef.current.click()} className="w-full h-48 border border-dashed border-white/20 rounded-xl flex items-center justify-center cursor-pointer hover:border-[#C1121F]/50 transition-colors bg-black/20 overflow-hidden">
                  {imageFile ? <img src={URL.createObjectURL(imageFile)} alt="preview" className="w-full h-full object-cover rounded-xl"/> : <span className="text-white/30 text-sm">Click to upload image</span>}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => setImageFile(e.target.files[0])}/>
                </div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Title</label><input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4" placeholder="Optional title..."/></div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Category</label><select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4">{categories.slice(1).map(c => <option key={c} value={c}>{c}</option>)}</select></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors">Cancel</button>
                <button type="submit" disabled={uploading} className="flex-1 py-2.5 rounded-lg bg-[#C1121F] hover:bg-[#a00f1a] text-white font-medium transition-colors disabled:opacity-70">
                  {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageGallery;
