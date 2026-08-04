import React, { useState, useEffect } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, X, Settings2 } from 'lucide-react';

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const defaultForm = { title: '', description: '', icon: '', isActive: true, order: 0 };
  const [form, setForm] = useState(defaultForm);

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await api.get('/services');
      setServices(res.data.data.data);
    } catch { toast.error('Failed to load services'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm(defaultForm); setShowModal(true); };
  const openEdit = (svc) => { setEditing(svc); setForm({ title: svc.title, description: svc.description, icon: svc.icon || '', isActive: svc.isActive, order: svc.order || 0 }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editing) { await api.put(`/services/${editing._id}`, form); toast.success('Service updated!'); }
      else { await api.post('/services', form); toast.success('Service created!'); }
      setShowModal(false); fetchServices();
    } catch (err) { toast.error(err.response?.data?.message || 'Action failed'); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    try { await api.delete(`/services/${id}`); toast.success('Deleted'); fetchServices(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-white mb-1">Manage Services</h1><p className="text-white/50 text-sm">Manage the services your company offers.</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 bg-[#C1121F] hover:bg-[#a00f1a] rounded-lg text-white font-medium transition-colors"><Plus size={18}/> Add Service</button>
      </div>

      {loading ? <div className="text-center py-12 text-white/40">Loading services...</div> :
        services.length === 0 ? <div className="admin-glass-panel text-center py-12 text-white/40">No services found. Add your first service.</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {services.map(svc => (
            <div key={svc._id} className="admin-glass-panel p-6 space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#C1121F]/10 border border-[#C1121F]/20 flex items-center justify-center text-[#C1121F]">
                  <Settings2 size={22}/>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(svc)} className="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"><Pencil size={14}/></button>
                  <button onClick={() => handleDelete(svc._id)} className="w-8 h-8 flex items-center justify-center bg-[#C1121F]/10 hover:bg-[#C1121F]/20 rounded-lg text-[#C1121F] transition-colors"><Trash2 size={14}/></button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white">{svc.title}</h3>
              <p className="text-sm text-white/60 line-clamp-3">{svc.description}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-xs text-white/40">Order: {svc.order}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${svc.isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/50'}`}>{svc.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="admin-glass-panel p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">{editing ? 'Edit Service' : 'Add Service'}</h2>
              <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white"><X size={22}/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Title *</label><input required type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4" placeholder="e.g. Wedding Planning"/></div>
              <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Description *</label><textarea required value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4 h-28 resize-none" placeholder="Describe what this service includes..."/></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Icon (optional)</label><input type="text" value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4" placeholder="icon name"/></div>
                <div><label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Order</label><input type="number" value={form.order} onChange={e => setForm({...form, order: parseInt(e.target.value)})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
              </div>
              <div className="flex items-center gap-3"><input type="checkbox" id="svcActive" checked={form.isActive} onChange={e => setForm({...form, isActive: e.target.checked})} className="w-4 h-4 accent-[#C1121F]"/><label htmlFor="svcActive" className="text-white/70 text-sm">Mark as Active (visible on site)</label></div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 py-2.5 rounded-lg bg-[#C1121F] hover:bg-[#a00f1a] text-white font-medium transition-colors disabled:opacity-70">{submitting ? 'Saving...' : editing ? 'Save Changes' : 'Create Service'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageServices;
