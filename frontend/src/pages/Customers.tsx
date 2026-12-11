import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { useAuthStore } from '../store/authStore';
import { useSearchStore } from '../store/searchStore';
import { useNotificationStore } from '../store/notificationStore';
import { motion } from 'framer-motion';
import { Users, Plus, Trash2, Loader2, Search, X, Mail, Phone, Building, AlertCircle, Pencil } from 'lucide-react';
import { toast } from 'sonner';

export default function Customers() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();
  
  const addNotification = useNotificationStore((state) => state.addNotification);
  const { searchQuery, setSearchQuery } = useSearchStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // DÜZENLEME İÇİN STATE'LER
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '' });

  const { data: customers, isLoading } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/customers/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch customers');
      return res.json();
    },
  });

  // HEM EKLEME HEM GÜNCELLEME İÇİN BİRLEŞTİRİLMİŞ MUTATION
  const saveCustomerMutation = useMutation({
    mutationFn: async (customerData: typeof formData) => {
      setErrorMsg(''); 
      const url = editingId 
        ? `http://localhost:8000/api/v1/customers/${editingId}` 
        : 'http://localhost:8000/api/v1/customers/';
      
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(customerData),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Failed to save customer');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      toast.success(editingId ? 'Customer updated successfully!' : 'Customer added successfully!');
      
      addNotification(
        editingId ? 'Customer Updated' : 'New Customer Added',
        `${formData.name} was successfully ${editingId ? 'updated' : 'added'} to CRM.`
      );
      
      closeModal();
    },
    onError: (error) => {
      setErrorMsg(error.message);
      toast.error(error.message);
    },
  });

  const deleteCustomerMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`http://localhost:8000/api/v1/customers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Failed to delete customer');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      toast.success('Customer deleted successfully!');
      addNotification('Customer Deleted', 'A customer was removed from the system.');
    },
    onError: (error) => toast.error(error.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveCustomerMutation.mutate(formData);
  };

  // DÜZENLE BUTONUNA TIKLANDIĞINDA
  const handleEditClick = (customer: any) => {
    setEditingId(customer.id);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone || '',
      company: customer.company || '',
    });
    setIsModalOpen(true);
    setErrorMsg('');
  };

  // YENİ EKLE BUTONUNA TIKLANDIĞINDA
  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', company: '' });
    setIsModalOpen(true);
    setErrorMsg('');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', company: '' });
  };

  const filteredCustomers = customers?.filter((c: any) => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.company && c.company.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-transparent flex">
      <Sidebar />
      
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 p-8 md:p-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Customers</h1>
              <p className="text-slate-400 mt-1">Manage your client relationships and contact details.</p>
            </div>
            <button
              onClick={handleAddClick}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all font-medium shadow-lg shadow-blue-500/20 active:scale-95 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" /> Add New Customer
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/40 backdrop-blur-sm">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-500" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search by name, email or company..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-sm text-slate-200 pl-10 pr-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
              <span className="text-sm font-medium text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/50">
                {filteredCustomers?.length || 0} Customers
              </span>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
            ) : filteredCustomers?.length === 0 ? (
              <div className="p-20 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-lg font-medium text-white mb-1">No customers found</h3>
                <p className="text-slate-400 max-w-sm">Your customer list is empty or your search didn't match any results.</p>
              </div>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-800 bg-slate-950/40 backdrop-blur-sm text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <div className="col-span-4">Customer Details</div>
                  <div className="col-span-4">Contact Info</div>
                  <div className="col-span-3">Company</div>
                  <div className="col-span-1 text-right">Actions</div>
                </div>

                <div className="divide-y divide-slate-800/60">
                  {filteredCustomers?.map((customer: any) => (
                    <div key={customer.id} className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-slate-800/30 transition-colors group">
                      
                      <div className="col-span-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold shrink-0">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0 pr-4">
                          <p className="text-sm font-semibold text-white truncate">{customer.name}</p>
                          <p className="text-xs text-slate-500 truncate mt-0.5">Added {new Date(customer.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="col-span-4 flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-xs text-slate-300">
                          <Mail className="w-3.5 h-3.5 text-slate-500" />
                          <span className="truncate">{customer.email}</span>
                        </div>
                        {customer.phone && (
                          <div className="flex items-center gap-2 text-xs text-slate-300">
                            <Phone className="w-3.5 h-3.5 text-slate-500" />
                            <span>{customer.phone}</span>
                          </div>
                        )}
                      </div>

                      <div className="col-span-3 flex items-center">
                        {customer.company ? (
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-800/60 px-2.5 py-1.5 rounded-lg border border-slate-700/50 max-w-full">
                            <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{customer.company}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-600 italic">No company</span>
                        )}
                      </div>

                      {/* AKSİYONLAR: DÜZENLE VE SİL */}
                      <div className="col-span-1 flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEditClick(customer)}
                          className="p-2 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
                          title="Edit Customer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteCustomerMutation.mutate(customer.id)}
                          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Delete Customer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="bg-slate-900/95 backdrop-blur-xl border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">
                {editingId ? 'Edit Customer' : 'Add New Customer'}
              </h2>
              <button onClick={closeModal} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl flex items-center gap-2 text-sm mb-4">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>{errorMsg}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="e.g. John Doe" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address</label>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone (Optional)</label>
                  <input type="text" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="+1 234 567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Company (Optional)</label>
                  <input type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" placeholder="Acme Corp" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-all">Cancel</button>
                <button type="submit" disabled={saveCustomerMutation.isPending} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50">
                  {saveCustomerMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (editingId ? 'Update Customer' : 'Save Customer')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}