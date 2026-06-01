// app/pos/dashboard/page.tsx (fixed version with proper text colors)
'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  Search, Plus, Minus, Trash2, CreditCard, Printer, 
  Receipt, Utensils, Clock, CheckCircle, X, 
  Users, Package, TrendingUp, ArrowUpDown, 
  Filter, Grid3x3, List, Settings as SettingsIcon,
  Wifi, WifiOff, AlertCircle, ChevronDown, Loader2
} from 'lucide-react';

// Types
interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  code: string;
  popular?: boolean;
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface Table {
  id: string;
  name: string;
  status: 'free' | 'occupied' | 'reserved';
  orderId?: string;
  customerCount?: number;
  server?: string;
}

// Dummy Menu Data with item codes for quick entry
const menuItems: MenuItem[] = [
  { id: 'BIR001', name: 'Chicken Biryani', price: 249, category: 'Biryani', code: 'B1', popular: true },
  { id: 'BIR002', name: 'Mutton Biryani', price: 349, category: 'Biryani', code: 'B2' },
  { id: 'BIR003', name: 'Veg Biryani', price: 199, category: 'Biryani', code: 'B3' },
  { id: 'BRD001', name: 'Butter Naan', price: 40, category: 'Breads', code: 'N1', popular: true },
  { id: 'BRD002', name: 'Garlic Naan', price: 45, category: 'Breads', code: 'N2' },
  { id: 'BRD003', name: 'Roti', price: 25, category: 'Breads', code: 'N3' },
  { id: 'CUR001', name: 'Paneer Butter Masala', price: 220, category: 'Curries', code: 'C1', popular: true },
  { id: 'CUR002', name: 'Butter Chicken', price: 280, category: 'Curries', code: 'C2', popular: true },
  { id: 'CUR003', name: 'Dal Makhani', price: 180, category: 'Curries', code: 'C3' },
  { id: 'CUR004', name: 'Chicken Curry', price: 250, category: 'Curries', code: 'C4' },
  { id: 'SOU001', name: 'Masala Dosa', price: 120, category: 'South Indian', code: 'S1', popular: true },
  { id: 'SOU002', name: 'Idli (2pcs)', price: 60, category: 'South Indian', code: 'S2' },
  { id: 'SOU003', name: 'Vada', price: 50, category: 'South Indian', code: 'S3' },
  { id: 'RIC001', name: 'Veg Fried Rice', price: 180, category: 'Rice', code: 'R1' },
  { id: 'RIC002', name: 'Chicken Fried Rice', price: 220, category: 'Rice', code: 'R2' },
  { id: 'BEV001', name: 'Mango Shake', price: 99, category: 'Beverages', code: 'M1' },
  { id: 'BEV002', name: 'Fresh Lime Soda', price: 60, category: 'Beverages', code: 'L1' },
  { id: 'BEV003', name: 'Masala Chai', price: 25, category: 'Beverages', code: 'T1' },
  { id: 'DES001', name: 'Gulab Jamun', price: 80, category: 'Desserts', code: 'G1' },
  { id: 'DES002', name: 'Ice Cream', price: 70, category: 'Desserts', code: 'I1' },
];

const categories = ['All', 'Biryani', 'Breads', 'Curries', 'South Indian', 'Rice', 'Beverages', 'Desserts'];
const tables: Table[] = Array.from({ length: 16 }, (_, i) => ({
  id: `T${String(i + 1).padStart(2, '0')}`,
  name: `Table ${i + 1}`,
  status: i < 4 ? 'occupied' : i === 5 ? 'reserved' : 'free',
  customerCount: i < 4 ? Math.floor(Math.random() * 4) + 1 : undefined,
  server: i < 4 ? ['Raj', 'Priya', 'Amit', 'Sunil'][i % 4] : undefined,
}));

export default function POSDashboard() {
  // State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [orderStatus, setOrderStatus] = useState<'taking' | 'payment'>('taking');
  const [quickCode, setQuickCode] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi'>('cash');
  const [cashTendered, setCashTendered] = useState<number>(0);
  const [isOnline, setIsOnline] = useState(true);
  const [notification, setNotification] = useState<{ type: string; text: string } | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const searchInputRef = useRef<HTMLInputElement>(null);
  const quickCodeRef = useRef<HTMLInputElement>(null);

  // Focus search on load
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Network status
  useEffect(() => {
    const handleOnline = () => { setIsOnline(true); showNotif('success', 'Back online'); };
    const handleOffline = () => { setIsOnline(false); showNotif('info', 'Offline mode - changes saved locally'); };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    setIsOnline(navigator.onLine);
    return () => { window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline); };
  }, []);

  const showNotif = (type: string, text: string) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 2000);
  };

  // Load/Save cart to localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('pos_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('pos_cart', JSON.stringify(cart));
  }, [cart]);

  // Filter menu
  const filteredMenu = menuItems.filter(item => 
    (selectedCategory === 'All' || item.category === selectedCategory) &&
    (item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     item.code.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Cart calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const change = cashTendered - total;

  // Add to cart
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showNotif('success', `${item.name} added`);
  };

  // Update quantity
  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return null;
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  // Remove item
  const removeItem = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  // Clear cart
  const clearCart = () => {
    if (confirm('Clear entire order?')) {
      setCart([]);
      setSelectedTable(null);
      setOrderStatus('taking');
    }
  };

  // Handle quick code entry
  const handleQuickCode = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && quickCode) {
      const item = menuItems.find(i => i.code.toLowerCase() === quickCode.toLowerCase());
      if (item) {
        addToCart(item);
        setQuickCode('');
      } else {
        showNotif('error', 'Item not found');
      }
    }
  };

  // Process payment and print receipt
  const processPayment = () => {
    if (!selectedTable) {
      showNotif('error', 'Please select a table first');
      return;
    }
    if (cart.length === 0) {
      showNotif('error', 'Cart is empty');
      return;
    }
    if (paymentMethod === 'cash' && cashTendered < total) {
      showNotif('error', 'Insufficient cash tendered');
      return;
    }
    
    setShowPaymentModal(false);
    generateReceipt();
    clearCart();
    showNotif('success', 'Payment successful!');
  };

  // Generate receipt
  const generateReceipt = () => {
    const receiptHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt ${selectedTable?.id}</title>
        <style>
          body { font-family: monospace; padding: 20px; max-width: 300px; margin: 0 auto; background: white; color: black; }
          .header { text-align: center; margin-bottom: 20px; }
          .divider { border-top: 1px dashed #000; margin: 10px 0; }
          .total { font-size: 18px; font-weight: bold; }
          .footer { text-align: center; margin-top: 20px; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>SPICEROUTE</h2>
          <p>Fine Indian Cuisine</p>
          <p>${new Date().toLocaleString()}</p>
          <p>Table: ${selectedTable?.name}</p>
          <p>Server: ${selectedTable?.server || 'POS'}</p>
        </div>
        <div class="divider"></div>
        ${cart.map(item => `
          <div style="display: flex; justify-content: space-between;">
            <span>${item.quantity}x ${item.name}</span>
            <span>₹${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        `).join('')}
        <div class="divider"></div>
        <div>Subtotal: ₹${subtotal.toFixed(2)}</div>
        <div>GST (5%): ₹${tax.toFixed(2)}</div>
        <div class="total">TOTAL: ₹${total.toFixed(2)}</div>
        <div class="divider"></div>
        <div>Payment: ${paymentMethod.toUpperCase()}</div>
        ${paymentMethod === 'cash' ? `<div>Cash: ₹${cashTendered.toFixed(2)}</div><div>Change: ₹${change.toFixed(2)}</div>` : ''}
        <div class="footer">
          <p>Thank you for dining with us!</p>
          <p>⭐ Please visit again ⭐</p>
        </div>
      </body>
      </html>
    `;
    
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(receiptHtml);
      win.document.close();
      win.print();
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // F2 - Focus search
      if (e.key === 'F2') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // F3 - Focus quick code
      if (e.key === 'F3') {
        e.preventDefault();
        quickCodeRef.current?.focus();
      }
      // F12 - Clear cart
      if (e.key === 'F12') {
        e.preventDefault();
        if (cart.length > 0 && confirm('Clear entire order?')) {
          clearCart();
        }
      }
      // Number keys 1-9 for categories
      const num = parseInt(e.key);
      if (!isNaN(num) && num >= 1 && num <= categories.length) {
        e.preventDefault();
        setSelectedCategory(categories[num - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [cart]);

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 px-4 py-2 rounded-lg shadow-lg text-sm ${
          notification.type === 'success' ? 'bg-green-600' : notification.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
        } text-white`}>
          {notification.text}
        </div>
      )}

      {/* Main Layout - 3 Column POS Style */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT COLUMN - Tables */}
        <div className="w-72 bg-gray-800 border-r border-gray-700 flex flex-col">
          <div className="p-3 border-b border-gray-700 bg-gray-800">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Tables</h2>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded ${isOnline ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                  {isOnline ? <Wifi size={12} className="inline mr-1" /> : <WifiOff size={12} className="inline mr-1" />}
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="grid grid-cols-2 gap-2">
              {tables.map(table => (
                <button
                  key={table.id}
                  onClick={() => setSelectedTable(table)}
                  className={`p-3 rounded-lg text-left transition-all ${
                    selectedTable?.id === table.id 
                      ? 'bg-orange-600 ring-2 ring-orange-400' 
                      : table.status === 'occupied' 
                        ? 'bg-gray-700 hover:bg-gray-650' 
                        : 'bg-gray-800/80 hover:bg-gray-700'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-mono font-bold text-white text-sm">{table.name}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      table.status === 'free' ? 'bg-green-900 text-green-300' :
                      table.status === 'occupied' ? 'bg-orange-900 text-orange-300' : 'bg-blue-900 text-blue-300'
                    }`}>
                      {table.status === 'free' ? 'Free' : table.status === 'occupied' ? 'Occ' : 'Res'}
                    </span>
                  </div>
                  {table.customerCount && (
                    <div className="text-xs text-gray-400 mt-1">
                      <Users size={10} className="inline mr-1" /> {table.customerCount} pax
                    </div>
                  )}
                  {table.server && (
                    <div className="text-xs text-gray-500 mt-0.5">{table.server}</div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN - Menu */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div className="bg-gray-800 border-b border-gray-700 p-3">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search item or code (F2)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="relative w-40">
                <input
                  ref={quickCodeRef}
                  type="text"
                  placeholder="Quick code (F3)"
                  value={quickCode}
                  onChange={(e) => setQuickCode(e.target.value)}
                  onKeyDown={handleQuickCode}
                  className="w-full bg-orange-900/50 border border-orange-700 rounded-lg py-2 px-3 text-sm text-white placeholder-orange-400 focus:outline-none focus:border-orange-500 font-mono text-center"
                />
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-700' : 'hover:bg-gray-700'} text-gray-300`}>
                  <Grid3x3 size={16} />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-700' : 'hover:bg-gray-700'} text-gray-300`}>
                  <List size={16} />
                </button>
              </div>
            </div>
            
            {/* Category Pills */}
            <div className="flex gap-1 mt-3 overflow-x-auto">
              {categories.map((cat, idx) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition ${
                    selectedCategory === cat 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                  }`}
                >
                  {cat} {idx < 9 && `(${idx + 1})`}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Grid */}
          <div className="flex-1 overflow-y-auto p-3">
            {filteredMenu.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Utensils size={32} className="mx-auto mb-2 opacity-50" />
                <p>No items found</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                {filteredMenu.map(item => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="bg-gray-800 hover:bg-gray-700 rounded-lg p-3 text-left transition border border-gray-700"
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-white text-sm font-medium">{item.name}</span>
                      {item.popular && <span className="text-xs bg-orange-900 text-orange-300 px-1 rounded">!</span>}
                    </div>
                    <div className="flex justify-between items-end mt-2">
                      <span className="text-orange-400 font-bold text-sm">₹{item.price}</span>
                      <span className="text-xs text-gray-500 font-mono">{item.code}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                {filteredMenu.map(item => (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg p-2 flex justify-between items-center border border-gray-700"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-gray-500 w-10">{item.code}</span>
                      <span className="text-white text-sm">{item.name}</span>
                    </div>
                    <span className="text-orange-400 font-bold text-sm">₹{item.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Info Bar */}
          <div className="bg-gray-800 border-t border-gray-700 p-2 text-xs text-gray-400 flex justify-between">
            <div>F2: Search | F3: Quick Code | F12: Clear Order</div>
            <div>Items: {cart.length} | Total: ₹{total.toFixed(2)}</div>
          </div>
        </div>

        {/* RIGHT COLUMN - Cart/Order */}
        <div className="w-96 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Order Header */}
          <div className="p-3 border-b border-gray-700 bg-gray-800">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Current Order</h2>
                {selectedTable && (
                  <div className="text-xs text-orange-400 mt-1">
                    {selectedTable.name} | Server: {selectedTable.server || 'POS'}
                  </div>
                )}
              </div>
              {selectedTable && (
                <button onClick={() => setSelectedTable(null)} className="text-gray-500 hover:text-gray-300">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-2">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Utensils size={32} className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">Select a table & add items</p>
                <p className="text-xs mt-1">or use quick codes</p>
              </div>
            ) : (
              <div className="space-y-1">
                {cart.map(item => (
                  <div key={item.id} className="bg-gray-700 rounded-lg p-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <span className="text-white text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-gray-400 ml-2">₹{item.price}</span>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-400">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded bg-gray-600 flex items-center justify-center hover:bg-gray-500 text-white">
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center font-mono text-white text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded bg-orange-600 flex items-center justify-center hover:bg-orange-500 text-white">
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-bold text-white">₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cart.length > 0 && (
            <div className="border-t border-gray-700 p-3 space-y-2">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-mono text-white">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GST (5%)</span>
                  <span className="font-mono text-white">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-700">
                  <span className="text-white">Total</span>
                  <span className="text-orange-400">₹{total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 text-white"
                >
                  <CreditCard size={16} />
                  Pay ₹{total.toFixed(2)}
                </button>
                <button
                  onClick={clearCart}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm text-white"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl w-96 max-w-full p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white">Payment</h3>
              <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Total Amount</label>
                <div className="text-2xl font-bold text-orange-400">₹{total.toFixed(2)}</div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 block mb-2">Payment Method</label>
                <div className="flex gap-2">
                  {['cash', 'card', 'upi'].map(method => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method as any)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize ${
                        paymentMethod === method ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
              
              {paymentMethod === 'cash' && (
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Cash Tendered</label>
                  <input
                    type="number"
                    value={cashTendered}
                    onChange={(e) => setCashTendered(parseFloat(e.target.value) || 0)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white text-right font-mono"
                    autoFocus
                  />
                  {cashTendered >= total && (
                    <div className="mt-2 text-sm text-green-400">
                      Change: ₹{change.toFixed(2)}
                    </div>
                  )}
                </div>
              )}
              
              <button
                onClick={processPayment}
                disabled={paymentMethod === 'cash' && cashTendered < total}
                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Complete Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}