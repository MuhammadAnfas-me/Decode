import React, { useState, useEffect, useRef } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Plus, Search, Pencil, Trash2, X, CalendarDays, ImageIcon } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [imageFile, setImageFile] = useState(null);
  const fileRef = useRef();

  const defaultForm = { title: '', description: '', date: '', location: '', category: 'Wedding', isUpcoming: true, isFeatured: false, clientName: '' };
  const [form, setForm] = useState(defaultForm);

  useEffect(() => { fetchEvents(); }, [page, search]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/events?page=${page}&limit=8&search=${search}`);
      setEvents(res.data.data.data);
      setTotalPages(res.data.data.pagination.pages);
    } catch {
      toast.error('Failed to fetch events');
    } finally { setLoading(false); }
  };

  const openCreate = () => { setEditingEvent(null); setForm(defaultForm); setImageFile(null); setShowModal(true); };
  const openEdit = (ev) => { setEditingEvent(ev); setForm({ title: ev.title, description: ev.description, date: ev.date?.substring(0,10), location: ev.location, category: ev.category, isUpcoming: ev.isUpcoming, isFeatured: ev.isFeatured, clientName: ev.clientName || '' }); setImageFile(null); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = editingEvent?.coverImage;
      if (imageFile) {
        const fd = new FormData();
        fd.append('image', imageFile);
        const up = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        imageUrl = up.data.data.url;
      }
      const payload = { ...form, coverImage: imageUrl };
      if (editingEvent) { await api.put(`/events/${editingEvent._id}`, payload); toast.success('Event updated!'); }
      else { await api.post('/events', payload); toast.success('Event created!'); }
      setShowModal(false); fetchEvents();
    } catch (err) { toast.error(err.response?.data?.message || 'Action failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return;
    try { await api.delete(`/events/${id}`); toast.success('Event deleted'); fetchEvents(); }
    catch { toast.error('Failed to delete event'); }
  };

  const categories = ['Wedding', 'Corporate', 'Birthday', 'Concert', 'Private', 'Cultural', 'Other'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-2xl font-bold text-white mb-1">Manage Events</h1><p className="text-white/50 text-sm">Add, edit and delete event portfolio entries.</p></div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 bg-[#C1121F] hover:bg-[#a00f1a] rounded-lg text-white font-medium transition-colors"><Plus size={18}/> Add Event</button>
      </div>

      <div className="admin-glass-panel p-4">
        <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18}/><input type="text" placeholder="Search events..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="w-full md:w-96 admin-input rounded-lg py-2 pl-10 pr-4"/></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading ? (<div className="col-span-4 text-center py-12 text-white/40">Loading events...</div>) :
          events.length === 0 ? (<div className="col-span-4 admin-glass-panel text-center py-12 text-white/40">No events found.</div>) :
          events.map(ev => (
            <div key={ev._id} className="admin-glass-panel overflow-hidden group">
              <div className="relative h-48 bg-black/30">
                {ev.coverImage ? <img src={ev.coverImage} alt={ev.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"/> : <div className="w-full h-full flex items-center justify-center text-white/20"><ImageIcon size={40}/></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"/>
                <div className="absolute top-3 right-3 flex gap-2">
                  {ev.isFeatured && <span className="bg-amber-500/80 text-white text-xs px-2 py-0.5 rounded-full">Featured</span>}
                  {ev.isUpcoming && <span className="bg-blue-500/80 text-white text-xs px-2 py-0.5 rounded-full">Upcoming</span>}
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-bold text-[#C1121F] uppercase tracking-widest">{ev.category}</span>
                  <h3 className="font-bold text-white text-sm leading-tight truncate">{ev.title}</h3>
                  {ev.date && <p className="text-white/60 text-xs flex items-center gap-1 mt-1"><CalendarDays size={11}/>{format(new Date(ev.date), 'MMM dd, yyyy')}</p>}
                </div>
              </div>
              <div className="p-3 flex gap-2 border-t border-white/5">
                <button onClick={() => openEdit(ev)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm bg-white/5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"><Pencil size={14}/> Edit</button>
                <button onClick={() => handleDelete(ev._id)} className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm bg-[#C1121F]/10 hover:bg-[#C1121F]/20 rounded-lg text-[#C1121F] transition-colors"><Trash2 size={14}/> Delete</button>
              </div>
            </div>
          ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i+1)} className={clsx("w-9 h-9 rounded-lg text-sm font-medium transition-colors", page === i+1 ? "bg-[#C1121F] text-white" : "bg-white/5 text-white/60 hover:bg-white/10")}>{i+1}</button>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="admin-glass-panel p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto admin-scroll">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">{editingEvent ? 'Edit Event' : 'Create New Event'}</h2>
              <button onClick={() => setShowModal(false)} className="text-white/50 hover:text-white"><X size={22}/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"><label className="label-xs">Event Title *</label><input required type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
                <div><label className="label-xs">Date</label><input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
                <div><label className="label-xs">Category</label><select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4">{categories.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                <div className="md:col-span-2"><label className="label-xs">Location</label><input type="text" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4"/></div>
                <div className="md:col-span-2"><label className="label-xs">Description</label><textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full admin-input rounded-lg py-2 px-4 h-28 resize-none"/></div>
                <div className="md:col-span-2"><label className="label-xs">Cover Image</label><div onClick={() => fileRef.current.click()} className="w-full h-32 border border-dashed border-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:border-[#C1121F]/50 transition-colors bg-black/20">{imageFile ? <span className="text-white/70 text-sm">{imageFile.name}</span> : <span className="text-white/30 text-sm">Click to upload image</span>}<input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => setImageFile(e.target.files[0])}/></div></div>
                <div className="flex items-center gap-3"><input type="checkbox" id="isUpcoming" checked={form.isUpcoming} onChange={e => setForm({...form, isUpcoming: e.target.checked})} className="w-4 h-4 accent-[#C1121F]"/><label htmlFor="isUpcoming" className="text-white/70 text-sm">Mark as Upcoming</label></div>
                <div className="flex items-center gap-3"><input type="checkbox" id="isFeatured" checked={form.isFeatured} onChange={e => setForm({...form, isFeatured: e.target.checked})} className="w-4 h-4 accent-[#C1121F]"/><label htmlFor="isFeatured" className="text-white/70 text-sm">Mark as Featured</label></div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 rounded-lg bg-[#C1121F] hover:bg-[#a00f1a] text-white font-medium transition-colors">{editingEvent ? 'Save Changes' : 'Create Event'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageEvents;
