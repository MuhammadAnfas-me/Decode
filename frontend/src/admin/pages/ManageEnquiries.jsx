import React, { useState, useEffect } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Search, Mail, Phone, Calendar, IndianRupee, MessageSquare, Check, X, RefreshCw } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';

const ManageEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await api.get('/enquiries');
      setEnquiries(res.data.data.data); // data.data is the pagination object, inner data is the array
    } catch (error) {
      toast.error('Failed to fetch enquiries');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.patch(`/enquiries/${id}/read`);
      setEnquiries(enquiries.map(e => e._id === id ? { ...e, isRead: true } : e));
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/enquiries/${id}`, { status });
      setEnquiries(enquiries.map(e => e._id === id ? { ...e, status } : e));
      toast.success('Status updated');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredEnquiries = enquiries.filter(enq => {
    const matchesSearch = enq.name.toLowerCase().includes(search.toLowerCase()) || 
                          enq.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || enq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Enquiries Inbox</h1>
          <p className="text-white/50">Manage and respond to client enquiries.</p>
        </div>
        <button 
          onClick={fetchEnquiries}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white transition-colors"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="admin-glass-panel p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full admin-input rounded-lg py-2 pl-10 pr-4"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          {['All', 'New', 'In Progress', 'Resolved', 'Spam'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={clsx(
                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                statusFilter === status 
                  ? "bg-[#C1121F] text-white" 
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12 text-white/40">Loading enquiries...</div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="text-center py-12 text-white/40 admin-glass-panel">
            No enquiries found matching your filters.
          </div>
        ) : (
          filteredEnquiries.map(enq => (
            <div 
              key={enq._id} 
              className={clsx(
                "admin-glass-panel p-6 transition-all duration-300",
                !enq.isRead && "border-l-4 border-l-[#C1121F] bg-white/[0.02]"
              )}
              onClick={() => !enq.isRead && markAsRead(enq._id)}
            >
              <div className="flex flex-col lg:flex-row gap-6 justify-between">
                <div className="space-y-4 flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-3">
                        {enq.name}
                        {!enq.isRead && <span className="bg-[#C1121F] text-white text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full">New</span>}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-white/50 mt-1">
                        <span className="flex items-center gap-1"><Mail size={14}/> {enq.email}</span>
                        {enq.phone && <span className="flex items-center gap-1"><Phone size={14}/> {enq.phone}</span>}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-white/40">
                        {format(new Date(enq.createdAt), 'MMM dd, yyyy HH:mm')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-white/5">
                    <div>
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Service</div>
                      <div className="text-sm font-medium text-white">{enq.service}</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Event Date</div>
                      <div className="text-sm font-medium text-white flex items-center gap-1">
                        <Calendar size={14} className="text-[#C1121F]"/>
                        {enq.eventDate ? format(new Date(enq.eventDate), 'MMM dd, yyyy') : 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Guests</div>
                      <div className="text-sm font-medium text-white">{enq.guestCount || 'Not specified'}</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Budget</div>
                      <div className="text-sm font-medium text-white flex items-center gap-1">
                        <IndianRupee size={14} className="text-[#C1121F]"/>
                        {enq.budget || 'Not specified'}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <MessageSquare size={14}/> Message
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed bg-black/20 p-4 rounded-lg border border-white/5">
                      {enq.message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col gap-2 min-w-[140px]">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1 lg:block hidden">Update Status</div>
                  <button 
                    onClick={() => updateStatus(enq._id, 'In Progress')}
                    disabled={enq.status === 'In Progress'}
                    className={clsx(
                      "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors border",
                      enq.status === 'In Progress' 
                        ? "bg-amber-500/20 text-amber-500 border-amber-500/30" 
                        : "bg-black/20 text-white/60 hover:text-white border-white/5 hover:border-white/20"
                    )}
                  >
                    In Progress
                  </button>
                  <button 
                    onClick={() => updateStatus(enq._id, 'Resolved')}
                    disabled={enq.status === 'Resolved'}
                    className={clsx(
                      "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors border flex items-center justify-center gap-2",
                      enq.status === 'Resolved' 
                        ? "bg-emerald-500/20 text-emerald-500 border-emerald-500/30" 
                        : "bg-black/20 text-white/60 hover:text-white border-white/5 hover:border-white/20"
                    )}
                  >
                    <Check size={16}/> Resolved
                  </button>
                  <button 
                    onClick={() => updateStatus(enq._id, 'Spam')}
                    disabled={enq.status === 'Spam'}
                    className={clsx(
                      "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors border flex items-center justify-center gap-2",
                      enq.status === 'Spam' 
                        ? "bg-red-500/20 text-red-500 border-red-500/30" 
                        : "bg-black/20 text-white/60 hover:text-white border-white/5 hover:border-white/20"
                    )}
                  >
                    <X size={16}/> Spam
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageEnquiries;
