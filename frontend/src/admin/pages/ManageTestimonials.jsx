import React, { useState, useEffect, useRef } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, X, Star } from 'lucide-react';
import clsx from 'clsx';

const ManageTestimonials = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef();
  const defaultForm = { clientName: '', designation: '', company: '', review: '', rating: 5, isActive: true };
  const [form, setForm] = useState(defaultForm);

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get('/testimonials?limit=50');
      setItems(res.data.data.data);
    } catch { toast.error('Failed to load testimonials'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm(defaultForm); setImageFile(null); setShowModal(true); };
  const openEdit = (item) => { setEditing(item); setForm({ clientName: item.clientName, designation: item.designation || '', company: item.company || '', review: item.review, rating: item.rating, isActive: item.isActive }); setImageFile(null); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let photoUrl = editing?.photo;
      if (imageFile) {
        const fd = new FormData(); fd.append('image', imageFile);
        const up = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        photoUrl = up.data.data.url;
      }
      const payload = { ...form, photo: photoUrl };
      if (editing) { await api.put(`/testimonials/${editing._id}`, payload); toast.success('Testimonial updated!'); }
      else { await api.post('/testimonials', payload); toast.success('Testimonial added!'); }
      setShowModal(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Action failed'); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this testimonial?')) return;
    try { await api.delete(`/testimonials/${id}`); toast.success('Deleted'); fetchItems(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-white mb-1">Manage Testimonials</h1><p className="text-white/50 text-sm">Manage client reviews and testimonials.</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 bg-[#C1121F] hover:bg-[#a00f1a] rounded-lg text-white font-medium transition-colors"><Plus size={18}/> Add Testimonial</button>
      </div>

      {loading ? <div className="text-center py-12 text-white/40">Loading...</div> :
        items.length === 0 ? <div className="admin-glass-panel text-center py-12 text-white/40">No testimonials found.</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item._id} className="admin-glass-panel p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-black/40 overflow-hidden border border-white/10 flex-shrink-0">
                  {item.photo ? <img src={item.photo} alt={item.clientName} className="w-full h-full object-cover"/> : <div className="w-full h-full flex items-center justify-center text-white/40 font-bold text-lg">{item.clientName?.charAt(0)}</div>}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item.clientName}</h3>
                  <p className="text-xs text-white/50">{item.designation}{item.company ? ` · ${item.company}` : ''}</p>
                </div>
              </div>
              <div className="flex gap-1">{Array.from({length:5}).map((_,i) => <Star key={i} size={14} className={i < item.rating ? "fill-amber-400 text-amber-400" : "text-white/20"}/>)}</div>
              <p className="text-sm text-white/70 leading-relaxed line-clamp-3">"{item.review}"</p>
              <div className="flex gap-2 pt-2 border-t border-white/5">
                <button onClick={() => openEdit(item)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm bg-white/5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"><Pencil size={13}/> Edit</button>
                <button onClick={() => handleDelete(item._id)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm bg-[#C1121F]/10 hover:bg-[#C1121F]/20 rounded-lg text-[#C1121F] transition-colors"><Trash2 size={13}/> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="admin-glass-panel p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto admin-scroll">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">{editing ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
              <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white"><X size={22}/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Client Photo</label>
                <div onClick={() => fileRef.current.click()} className="w-24 h-24 border border-dashed border-white/20 rounded-full flex items-center justify-center cursor-pointer hover:border-[#C1121F]/50 transition-colors bg-black/20 overflow-hidden mx-auto">
                  {imageFile ? <img src={URL.createObjectURL(imageFile)} alt="preview" className="w-full h-full object-cover"/> : editing?.photo ? <img src={editing.photo} alt="current" className="w-full h-full object-cover"/> : <span className="text-white/30 text-xs text-center">Click to upload</span>}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => setImageFile(e.target.files[0])}/>
                </div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Client Name *</label><input required type="text" value={form.clientName} onChange={e => setForm({...form, clientName: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Designation</label><input type="text" value={form.designation} onChange={e => setForm({...form, designation: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Company</label><input type="text" value={form.company} onChange={e => setForm({...form, company: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Rating</label>
                <div className="flex gap-2">{Array.from({length:5}).map((_,i) => <button key={i} type="button" onClick={() => setForm({...form, rating: i+1})}><Star size={24} className={i < form.rating ? "fill-amber-400 text-amber-400" : "text-white/20 hover:text-amber-400/50"}/></button>)}</div>
              </div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Review *</label><textarea required value={form.review} onChange={e => setForm({...form, review: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4 h-24 resize-none"/></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 py-2.5 rounded-lg bg-[#C1121F] hover:bg-[#a00f1a] text-white font-medium transition-colors disabled:opacity-70">{submitting ? 'Saving...' : editing ? 'Save' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTestimonials;
