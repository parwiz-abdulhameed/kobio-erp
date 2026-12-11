import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, Loader2, X, AlertCircle, Trash2, DollarSign, User, Minus } from 'lucide-react';
import { toast } from 'sonner';

export default function Sales() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();
  
  const addNotification = useNotificationStore((state) => state.addNotification);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const [selectedCustomer, setSelectedCustomer] = useState<number | ''>('');
  const [cartItems, setCartItems] = useState<{ product_id: number; quantity: number }[]>([]);
  const [currentProduct, setCurrentProduct] = useState<number | ''>('');
  const [currentQuantity, setCurrentQuantity] = useState(1);

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/orders/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch orders');
      return res.json();
    },
  });

  const { data: customers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/customers/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch customers');
      return res.json();
    },
  });

  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/products/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: { customer_id: number; items: any[] }) => {
      setErrorMsg('');
      const res = await fetch('http://localhost:8000/api/v1/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || 'Failed to create order');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Sale completed successfully!');
      addNotification('New Sale Completed', 'A new order was successfully created and stock was updated.');
      closeModal();
    },
    onError: (error) => {
      setErrorMsg(error.message);
      toast.error(error.message);
    },
  });

  const handleAddToCart = () => {
    if (!currentProduct || currentQuantity <= 0) return;
    const existingItemIndex = cartItems.findIndex(item => item.product_id === currentProduct);
    if (existingItemIndex >= 0) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += currentQuantity;
      setCartItems(updatedItems);
    } else {
      setCartItems([...cartItems, { product_id: Number(currentProduct), quantity: currentQuantity }]);
    }
    setCurrentProduct('');
    setCurrentQuantity(1);
  };

  const handleRemoveFromCart = (index: number) => {
    const updatedItems = [...cartItems];
    updatedItems.splice(index, 1);
    setCartItems(updatedItems);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || cartItems.length === 0) {
      setErrorMsg('Please select a customer and add at least one product.');
      return;
    }
    createOrderMutation.mutate({
      customer_id: Number(selectedCustomer),
      items: cartItems,
    });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCustomer('');
    setCartItems([]);
    setCurrentProduct('');
    setCurrentQuantity(1);
    setErrorMsg('');
  };

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products?.find((p: any) => p.id === item.product_id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-transparent flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-8 md:p-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Sales & Orders</h1>
              <p className="text-slate-400 mt-1">Create new sales and track your order history.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all font-medium shadow-lg shadow-emerald-500/20 active:scale-95 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" /> Create New Sale
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/40 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-white">Order History</h2>
              <span className="text-sm font-medium text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/50">
                {orders?.length || 0} Orders
              </span>
            </div>

            {ordersLoading ? (
              <div className="flex justify-center items-center h-64 text-slate-500">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
            ) : orders?.length === 0 ? (
              <div className="p-20 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-lg font-medium text-white mb-1">No orders found</h3>
                <p className="text-slate-400 max-w-sm">You haven't made any sales yet. Click "Create New Sale" to get started.</p>
              </div>
            ) : (
              <div className="w-full">
                <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-800 bg-slate-950/40 backdrop-blur-sm text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <div className="col-span-2">Order ID</div>
                  <div className="col-span-4">Customer</div>
                  <div className="col-span-3">Date</div>
                  <div className="col-span-3 text-right">Total Amount</div>
                </div>

                <div className="divide-y divide-slate-800/60">
                  {orders?.map((order: any) => (
                    <div key={order.id} className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-slate-800/30 transition-colors">
                      <div className="col-span-2">
                        <span className="font-mono text-sm text-slate-300 bg-slate-800/80 px-2.5 py-1.5 rounded-md border border-slate-700/50">
                          #{order.id.toString().padStart(4, '0')}
                        </span>
                      </div>
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                          <User className="w-4 h-4 text-slate-400" />
                        </div>
                        <span className="text-sm font-medium text-white truncate">
                          {order.customer?.name || 'Unknown Customer'}
                        </span>
                      </div>
                      <div className="col-span-3 text-sm text-slate-400">
                        {new Date(order.created_at).toLocaleString()}
                      </div>
                      <div className="col-span-3 text-right">
                        <span className="text-base font-bold text-emerald-400">
                          ${order.total_amount.toFixed(2)}
                        </span>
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
            className="bg-slate-900/95 backdrop-blur-xl border border-slate-700 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">Create New Sale</h2>
              <button onClick={closeModal} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmitOrder} className="p-5">
              
              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl flex items-center gap-2 text-sm mb-4">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p>{errorMsg}</p>
                </div>
              )}

              <div className="mb-5">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Select Customer</label>
                <select 
                  value={selectedCustomer} 
                  onChange={(e) => setSelectedCustomer(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 text-white px-4 py-2.5 rounded-xl outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none text-sm"
                  required
                >
                  <option value="" disabled>Choose a customer...</option>
                  {customers?.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 mb-5">
                <label className="block text-sm font-medium text-slate-300 mb-2">Add Products</label>
                
                <div className="flex gap-2 mb-3">
                  <select 
                    value={currentProduct} 
                    onChange={(e) => setCurrentProduct(Number(e.target.value))}
                    className="flex-1 bg-slate-900 border border-slate-700 text-white px-3 py-2 rounded-lg outline-none focus:border-blue-500 appearance-none text-sm"
                  >
                    <option value="" disabled>Select product...</option>
                    {products?.filter((p: any) => p.stock_quantity > 0).map((p: any) => (
                      <option key={p.id} value={p.id}>{p.name} - ${p.price} (Stok: {p.stock_quantity})</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg overflow-hidden shrink-0">
                    <button 
                      type="button"
                      onClick={() => setCurrentQuantity(Math.max(1, currentQuantity - 1))}
                      className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input 
                      type="number" 
                      min="1" 
                      value={currentQuantity} 
                      onChange={(e) => setCurrentQuantity(parseInt(e.target.value) || 1)}
                      className="w-12 bg-transparent text-white text-center outline-none text-sm"
                    />
                    <button 
                      type="button"
                      onClick={() => setCurrentQuantity(currentQuantity + 1)}
                      className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button 
                    type="button" 
                    onClick={handleAddToCart}
                    disabled={!currentProduct}
                    className="flex-1 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" /> Add to Cart
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <h3 className="text-sm font-medium text-slate-300 mb-2">Cart Items</h3>
                {cartItems.length === 0 ? (
                  <p className="text-sm text-slate-500 italic text-center py-3 bg-slate-950/30 rounded-xl border border-slate-800/50">No items in cart</p>
                ) : (
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                    {cartItems.map((item, index) => {
                      const product = products?.find((p: any) => p.id === item.product_id);
                      return (
                        <div key={index} className="flex justify-between items-center bg-slate-950/50 border border-slate-800 p-3 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-white">{product?.name}</span>
                            <span className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">x {item.quantity}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-emerald-400 font-medium">${(product?.price * item.quantity).toFixed(2)}</span>
                            <button type="button" onClick={() => handleRemoveFromCart(index)} className="text-slate-500 hover:text-red-400 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-800 mt-2">
                <div>
                  <p className="text-sm text-slate-400 mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-white flex items-center gap-1">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                    {calculateCartTotal().toFixed(2)}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={closeModal} className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-all">Cancel</button>
                  <button type="submit" disabled={createOrderMutation.isPending || cartItems.length === 0} className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50">
                    {createOrderMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Complete Sale'}
                  </button>
                </div>
              </div>

            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}