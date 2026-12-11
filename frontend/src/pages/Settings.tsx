import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { useAuthStore } from '../store/authStore';
import { useAppSettingsStore } from '../store/appSettingsStore';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Shield, Bell, Loader2, Save, KeyRound, ChevronDown, Upload, Trash2, Image as ImageIcon, Building2, MonitorPlay, Link as LinkIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function Settings() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();
  
  const { appName, appLogo, setAppName, setAppLogo, backgroundType, backgroundValue, setBackground, resetBranding } = useAppSettingsStore();
  const [isBrandingOpen, setIsBrandingOpen] = useState(false);
  
  // Branding Local State
  const [localAppName, setLocalAppName] = useState(appName);
  const [localAppLogo, setLocalAppLogo] = useState<string | null>(appLogo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Background Local State
  const [localBgType, setLocalBgType] = useState(backgroundType);
  const [localBgValue, setLocalBgValue] = useState<string | null>(backgroundValue);
  const [videoUrlInput, setVideoUrlInput] = useState(backgroundType === 'video' && backgroundValue ? backgroundValue : '');
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch user');
      return res.json();
    },
  });

  useEffect(() => {
    if (user) {
      setFullName(user.full_name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  // --- LOGO İŞLEMLERİ ---
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      toast.error('Logo size must be less than 1MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setLocalAppLogo(reader.result as string);
    reader.readAsDataURL(file);
  };

  // --- ARKA PLAN GÖRSELİ YÜKLEME ---
  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      toast.error('Image size must be less than 2MB to prevent performance issues.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setLocalBgType('image');
      setLocalBgValue(reader.result as string);
      setVideoUrlInput('');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSettings = () => {
    setAppName(localAppName);
    setAppLogo(localAppLogo);
    setBackground(localBgType, localBgValue);
    toast.success('Settings saved successfully!');
  };

  const handleResetSettings = () => {
    resetBranding();
    setLocalAppName('Kobio ERP');
    setLocalAppLogo(null);
    setLocalBgType('default');
    setLocalBgValue(null);
    setVideoUrlInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (bgFileInputRef.current) bgFileInputRef.current.value = '';
    toast.success('Settings reset to default.');
  };

  const updateProfileMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ full_name: fullName, email }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.detail || 'Failed to update profile');
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success('Profile updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
    onError: (error: any) => toast.error(error.message),
  });

  const changePasswordMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/auth/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.detail || 'Failed to change password');
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success('Password updated successfully!');
      setOldPassword('');
      setNewPassword('');
    },
    onError: (error: any) => toast.error(error.message),
  });

  if (isLoading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500"><Loader2 className="w-10 h-10 animate-spin" /></div>;
  if (isError) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-500">Connection Error! Check Docker.</div>;

  return (
    <div className="min-h-screen bg-transparent flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
            <p className="text-slate-400 mt-1">Manage your account preferences and profile.</p>
          </div>

          <div className="max-w-3xl space-y-6">
            
            {/* BRANDING & APPEARANCE (AÇILIR MENÜ) */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <button 
                onClick={() => setIsBrandingOpen(!isBrandingOpen)}
                className="w-full flex items-center justify-between p-6 hover:bg-slate-800/50 transition-colors"
              >
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-400" /> Branding & Appearance
                </h2>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isBrandingOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isBrandingOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 border-t border-slate-800 space-y-8">
                      
                      {/* Logo & İsim */}
                      <div className="space-y-5">
                        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">App Identity</h3>
                        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800 flex items-center gap-4">
                          {localAppLogo ? (
                            <img src={localAppLogo} alt="Logo" className="w-14 h-14 rounded-xl object-cover border border-slate-700" />
                          ) : (
                            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                              <span className="text-white font-bold text-2xl">{localAppName.charAt(0).toUpperCase() || 'K'}</span>
                            </div>
                          )}
                          <div>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Preview</p>
                            <p className="text-lg font-bold text-white">{localAppName || 'Kobio ERP'}</p>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5">Application Name</label>
                          <input type="text" value={localAppName} onChange={(e) => setLocalAppName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2.5 rounded-xl outline-none focus:border-indigo-500 transition-colors" placeholder="e.g. Kobio ERP" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5">Application Logo (Max 1MB)</label>
                          <div className="flex gap-3">
                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" />
                            <button onClick={() => fileInputRef.current?.click()} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-700 transition-colors flex items-center justify-center gap-2">
                              <Upload className="w-4 h-4" /> Upload Logo
                            </button>
                            {localAppLogo && (
                              <button onClick={() => { setLocalAppLogo(null); if (fileInputRef.current) fileInputRef.current.value = ''; }} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2.5 rounded-xl text-sm font-medium border border-red-500/30 transition-colors flex items-center gap-2">
                                <Trash2 className="w-4 h-4" /> Remove
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Arka Plan Ayarları */}
                      <div className="space-y-5 pt-6 border-t border-slate-800">
                        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                          <MonitorPlay className="w-4 h-4" /> Background Settings
                        </h3>
                        
                        <div className="grid grid-cols-3 gap-3">
                          <button onClick={() => { setLocalBgType('default'); setLocalBgValue(null); setVideoUrlInput(''); }} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${localBgType === 'default' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'}`}>Default</button>
                          <button onClick={() => setLocalBgType('image')} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${localBgType === 'image' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'}`}>Image</button>
                          <button onClick={() => setLocalBgType('video')} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${localBgType === 'video' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'}`}>Video</button>
                        </div>

                        {/* Görsel Yükleme */}
                        {localBgType === 'image' && (
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                            <label className="block text-sm font-medium text-slate-300 mb-2">Upload Background Image (Max 2MB)</label>
                            <input type="file" accept="image/*" ref={bgFileInputRef} onChange={handleBgImageUpload} className="hidden" />
                            <button onClick={() => bgFileInputRef.current?.click()} className="w-full bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-700 transition-colors flex items-center justify-center gap-2">
                              <ImageIcon className="w-4 h-4" /> Select Image
                            </button>
                            {localBgValue && localBgType === 'image' && (
                              <p className="text-xs text-emerald-400 mt-2 text-center flex items-center justify-center gap-1"><ImageIcon className="w-3 h-3" /> Image selected successfully.</p>
                            )}
                          </div>
                        )}

                        {/* Video URL Girme */}
                        {localBgType === 'video' && (
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 space-y-3">
                            <label className="block text-sm font-medium text-slate-300">Video URL</label>
                            <div className="relative">
                              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                              <input type="url" value={videoUrlInput} onChange={(e) => { setVideoUrlInput(e.target.value); setLocalBgValue(e.target.value); }} className="w-full bg-slate-900 border border-slate-800 text-white pl-10 pr-4 py-2.5 rounded-xl outline-none focus:border-indigo-500 transition-colors" placeholder="https://example.com/video.mp4" />
                            </div>
                            <p className="text-xs text-slate-500">Enter a direct MP4 link. (Yüklenen dosyalar sistemi yavaşlatır, bu yüzden URL önerilir).</p>
                            
                            {/* HAZIR VİDEOLAR */}
                            <div className="pt-2 border-t border-slate-800/50 mt-2">
                              <p className="text-xs text-slate-400 mb-2">Örnek Hazır Videolar:</p>
                              <div className="flex flex-col gap-2">
                                <button onClick={() => { setVideoUrlInput('https://cdn.coverr.co/videos/coverr-a-server-room-1573/1080p.mp4'); setLocalBgValue('https://cdn.coverr.co/videos/coverr-a-server-room-1573/1080p.mp4'); }} className="text-left text-xs text-indigo-400 hover:text-indigo-300 hover:underline">Server Room (Teknoloji)</button>
                                <button onClick={() => { setVideoUrlInput('https://cdn.coverr.co/videos/coverr-abstract-blue-and-purple-lights-4363/1080p.mp4'); setLocalBgValue('https://cdn.coverr.co/videos/coverr-abstract-blue-and-purple-lights-4363/1080p.mp4'); }} className="text-left text-xs text-indigo-400 hover:text-indigo-300 hover:underline">Abstract Blue Lights (Soyut)</button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Butonlar */}
                      <div className="flex justify-between gap-3 pt-4 border-t border-slate-800">
                        <button onClick={handleResetSettings} className="text-sm text-slate-400 hover:text-white px-4 py-2 rounded-lg transition-colors">
                          Reset to Default
                        </button>
                        <button onClick={handleSaveSettings} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                          <Save className="w-4 h-4" /> Save Appearance
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Profil Bilgileri, Şifre, Bildirimler... (Aynı kalacak, burayı kısaltıyorum sadece background ekliyoruz) */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" /> Profile Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Full Name</label>
                  <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-white pl-10 pr-4 py-2.5 rounded-xl outline-none focus:border-blue-500 transition-colors" />
                  </div>
                </div>
              </div>
              <button onClick={() => updateProfileMutation.mutate()} disabled={updateProfileMutation.isPending} className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                {updateProfileMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" /> Security
              </h2>
              <p className="text-sm text-slate-400 mb-4">Update your password to keep your account secure.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">Current Password</label>
                  <input type="password" placeholder="••••••••" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2.5 rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">New Password</label>
                  <input type="password" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-white px-4 py-2.5 rounded-xl outline-none focus:border-emerald-500 transition-colors" />
                </div>
              </div>
              <button onClick={() => { if(!oldPassword || !newPassword) { toast.error("Please enter both passwords."); return; } changePasswordMutation.mutate(); }} disabled={changePasswordMutation.isPending} className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50">
                {changePasswordMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <><KeyRound className="w-4 h-4" /> Update Password</>}
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" /> Notifications
              </h2>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-white">Email Notifications</p>
                  <p className="text-xs text-slate-500 mt-0.5">Receive alerts about low stock levels.</p>
                </div>
                <button onClick={() => { setEmailNotifications(!emailNotifications); toast.success(emailNotifications ? 'Email notifications disabled.' : 'Email notifications enabled.'); }} className={`w-11 h-6 rounded-full relative transition-colors ${emailNotifications ? 'bg-blue-600' : 'bg-slate-700'}`}>
                  <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-all ${emailNotifications ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}