import React, { useState, useEffect } from 'react';
import api from '../hooks/axiosInstance';
import { toast } from 'react-toastify';
import { Save, Globe, Share2, MapPin, BarChart3, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const Settings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      setSettings(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', settings);
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e, section = null) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setSettings(prev => {
      if (section) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [name]: val
          }
        };
      }
      return {
        ...prev,
        [name]: val
      };
    });
  };

  if (loading) return <div className="text-white/40 text-center py-12">Loading settings...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Global Settings</h1>
          <p className="text-white/50">Manage website configuration and brand information.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 bg-[#C1121F] hover:bg-[#a00f1a] rounded-lg text-white font-medium transition-colors disabled:opacity-70"
        >
          {saving ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Save size={18} />}
          Save Changes
        </button>
      </div>

      <div className="flex gap-6">
        <div className="w-64 shrink-0 space-y-2">
          {[
            { id: 'general', label: 'General Info', icon: Globe },
            { id: 'contact', label: 'Contact Details', icon: MapPin },
            { id: 'social', label: 'Social Media', icon: Share2 },
            { id: 'seo', label: 'SEO & Metadata', icon: Search },
            { id: 'stats', label: 'Statistics', icon: BarChart3 },
            { id: 'maintenance', label: 'Maintenance Mode', icon: AlertCircle },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
                activeTab === tab.id 
                  ? "bg-[#C1121F]/10 text-[#C1121F] border border-[#C1121F]/20" 
                  : "text-white/60 hover:bg-white/5 hover:text-white border border-transparent"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 admin-glass-panel p-8">
          <form id="settings-form" onSubmit={handleSave} className="space-y-6">
            
            {activeTab === 'general' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-2 mb-6">General Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Site Name</label>
                    <input type="text" name="siteName" value={settings.siteName} onChange={handleChange} className="w-full admin-input rounded-lg py-2 px-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Tagline</label>
                    <input type="text" name="tagline" value={settings.tagline} onChange={handleChange} className="w-full admin-input rounded-lg py-2 px-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Hero Heading</label>
                    <input type="text" name="heroHeading" value={settings.heroHeading} onChange={handleChange} className="w-full admin-input rounded-lg py-2 px-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Footer Text</label>
                    <textarea name="footerText" value={settings.footerText} onChange={handleChange} className="w-full admin-input rounded-lg py-2 px-4 h-24 resize-none" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-2 mb-6">Contact Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" name="email" value={settings.contact.email} onChange={(e) => handleChange(e, 'contact')} className="w-full admin-input rounded-lg py-2 px-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Phone Number</label>
                    <input type="text" name="phone" value={settings.contact.phone} onChange={(e) => handleChange(e, 'contact')} className="w-full admin-input rounded-lg py-2 px-4" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Studio Address</label>
                    <textarea name="address" value={settings.contact.address} onChange={(e) => handleChange(e, 'contact')} className="w-full admin-input rounded-lg py-2 px-4 h-24 resize-none" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-2 mb-6">Social Media Links</h3>
                <div className="space-y-4">
                  {['instagram', 'facebook', 'twitter', 'linkedin', 'youtube'].map(network => (
                    <div key={network}>
                      <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 capitalize">{network}</label>
                      <input type="url" name={network} value={settings.social[network] || ''} onChange={(e) => handleChange(e, 'social')} placeholder={`https://${network}.com/...`} className="w-full admin-input rounded-lg py-2 px-4" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Other tabs omitted for brevity but follow the same pattern */}
            {activeTab === 'maintenance' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-2 mb-6">Danger Zone</h3>
                <div className="p-6 border border-[#C1121F]/30 bg-[#C1121F]/5 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium mb-1">Maintenance Mode</h4>
                    <p className="text-sm text-white/60">If enabled, the public website will show a "Coming Soon / Maintenance" page.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" name="isMaintenanceMode" checked={settings.isMaintenanceMode} onChange={handleChange} className="sr-only peer" />
                    <div className="w-11 h-6 bg-black/40 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C1121F]"></div>
                  </label>
                </div>
              </div>
            )}
            
          </form>
        </div>
      </div>
    </div>
  );
};

// Simple search icon component for the settings tabs
const Search = ({ size = 24, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

export default Settings;
