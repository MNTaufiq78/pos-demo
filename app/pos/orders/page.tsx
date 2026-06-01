// app/pos/orders/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Clock, ChefHat, CheckCircle, Printer, Eye, Search, Filter, ArrowUpDown } from 'lucide-react';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  tableId: string;
  tableName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'served';
  timestamp: Date;
  customerName?: string;
  server?: string;
  orderType: 'dine-in' | 'takeaway' | 'delivery';
}

// Dummy orders data
const dummyOrders: Order[] = [
  {
    id: 'ORD-001',
    tableId: 'T04',
    tableName: 'Table 4',
    items: [
      { name: 'Chicken Biryani', quantity: 2, price: 249 },
      { name: 'Butter Naan', quantity: 3, price: 40 },
      { name: 'Paneer Butter Masala', quantity: 1, price: 220 },
    ],
    subtotal: 838,
    tax: 41.90,
    total: 879.90,
    status: 'pending',
    timestamp: new Date(Date.now() - 15 * 60000),
    customerName: 'Rajesh Kumar',
    server: 'Amit',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-002',
    tableId: 'T07',
    tableName: 'Table 7',
    items: [
      { name: 'Masala Dosa', quantity: 2, price: 120 },
      { name: 'Idli (2pcs)', quantity: 1, price: 60 },
      { name: 'Filter Coffee', quantity: 2, price: 35 },
    ],
    subtotal: 370,
    tax: 18.50,
    total: 388.50,
    status: 'preparing',
    timestamp: new Date(Date.now() - 35 * 60000),
    customerName: 'Priya Sharma',
    server: 'Priya',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-003',
    tableId: 'T12',
    tableName: 'Table 12',
    items: [
      { name: 'Mutton Biryani', quantity: 1, price: 349 },
      { name: 'Garlic Naan', quantity: 2, price: 45 },
      { name: 'Raita', quantity: 1, price: 50 },
    ],
    subtotal: 489,
    tax: 24.45,
    total: 513.45,
    status: 'ready',
    timestamp: new Date(Date.now() - 50 * 60000),
    customerName: 'Suresh Verma',
    server: 'Raj',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-004',
    tableId: 'T03',
    tableName: 'Table 3',
    items: [
      { name: 'Butter Chicken', quantity: 1, price: 280 },
      { name: 'Roti', quantity: 3, price: 25 },
      { name: 'Veg Fried Rice', quantity: 1, price: 180 },
    ],
    subtotal: 535,
    tax: 26.75,
    total: 561.75,
    status: 'served',
    timestamp: new Date(Date.now() - 90 * 60000),
    customerName: 'Anjali Mehta',
    server: 'Sunil',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-005',
    tableId: 'T08',
    tableName: 'Table 8',
    items: [
      { name: 'Chicken Biryani', quantity: 1, price: 249 },
      { name: 'Gulab Jamun', quantity: 2, price: 80 },
      { name: 'Mango Shake', quantity: 1, price: 99 },
    ],
    subtotal: 508,
    tax: 25.40,
    total: 533.40,
    status: 'pending',
    timestamp: new Date(Date.now() - 10 * 60000),
    customerName: 'Vikram Singh',
    server: 'Amit',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-006',
    tableId: 'T15',
    tableName: 'Table 15',
    items: [
      { name: 'Dal Makhani', quantity: 1, price: 180 },
      { name: 'Butter Naan', quantity: 2, price: 40 },
      { name: 'Ice Cream', quantity: 1, price: 70 },
    ],
    subtotal: 330,
    tax: 16.50,
    total: 346.50,
    status: 'preparing',
    timestamp: new Date(Date.now() - 25 * 60000),
    customerName: 'Neha Gupta',
    server: 'Priya',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-007',
    tableId: 'T02',
    tableName: 'Table 2',
    items: [
      { name: 'Chicken Curry', quantity: 1, price: 250 },
      { name: 'Roti', quantity: 2, price: 25 },
      { name: 'Fresh Lime Soda', quantity: 2, price: 60 },
    ],
    subtotal: 420,
    tax: 21.00,
    total: 441.00,
    status: 'ready',
    timestamp: new Date(Date.now() - 45 * 60000),
    customerName: 'Rohan Das',
    server: 'Raj',
    orderType: 'dine-in',
  },
  {
    id: 'ORD-008',
    tableId: 'T10',
    tableName: 'Table 10',
    items: [
      { name: 'Paneer Butter Masala', quantity: 1, price: 220 },
      { name: 'Garlic Naan', quantity: 1, price: 45 },
      { name: 'Masala Chai', quantity: 2, price: 25 },
    ],
    subtotal: 315,
    tax: 15.75,
    total: 330.75,
    status: 'served',
    timestamp: new Date(Date.now() - 75 * 60000),
    customerName: 'Kavita Reddy',
    server: 'Sunil',
    orderType: 'dine-in',
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(dummyOrders);
  const [filter, setFilter] = useState<'all' | 'pending' | 'preparing' | 'ready' | 'served'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Load orders from localStorage if available
  useEffect(() => {
    const savedOrders = localStorage.getItem('pos_orders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      // Merge with dummy orders for demo
      setOrders([...parsedOrders, ...dummyOrders]);
    }
  }, []);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return <Clock size={16} className="text-yellow-400" />;
      case 'preparing': return <ChefHat size={16} className="text-blue-400" />;
      case 'ready': return <CheckCircle size={16} className="text-green-400" />;
      case 'served': return <CheckCircle size={16} className="text-gray-500" />;
      default: return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending': return 'Pending';
      case 'preparing': return 'Preparing';
      case 'ready': return 'Ready';
      case 'served': return 'Served';
      default: return status;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-900/50 text-yellow-400 border-yellow-700';
      case 'preparing': return 'bg-blue-900/50 text-blue-400 border-blue-700';
      case 'ready': return 'bg-green-900/50 text-green-400 border-green-700';
      case 'served': return 'bg-gray-800 text-gray-400 border-gray-700';
      default: return 'bg-gray-800 text-gray-400';
    }
  };

  const getOrderTypeIcon = (type: string) => {
    switch(type) {
      case 'dine-in': return '🍽️';
      case 'takeaway': return '🥡';
      case 'delivery': return '🛵';
      default: return '🍽️';
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = searchQuery === '' || 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.tableName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.customerName && order.customerName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <h1 className="text-xl font-bold text-white">Active Orders</h1>
        <p className="text-sm text-gray-400 mt-1">Manage and track all restaurant orders</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search by order ID, table, or customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />
          </div>
          <div className="flex gap-1">
            {['all', 'pending', 'preparing', 'ready', 'served'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  filter === status
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                }`}
              >
                {status === 'all' ? 'All Orders' : getStatusText(status)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={32} className="text-gray-600" />
            </div>
            <p className="text-gray-400">No orders found</p>
            <p className="text-sm text-gray-500 mt-1">Create orders from the dashboard</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredOrders.map(order => (
              <div
                key={order.id}
                className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-gray-600 transition"
              >
                {/* Order Header */}
                <div className="bg-gray-800/95 p-4 border-b border-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Order</span>
                        <span className="font-mono font-bold text-white text-sm">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-orange-400 font-medium">{order.tableName}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-xs text-gray-400">{getOrderTypeIcon(order.orderType)} {order.orderType}</span>
                      </div>
                      {order.customerName && (
                        <p className="text-xs text-gray-500 mt-1">{order.customerName}</p>
                      )}
                    </div>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span>{getStatusText(order.status)}</span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-4">
                  <div className="space-y-2 max-h-36 overflow-y-auto">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-300">
                          <span className="text-orange-400">{item.quantity}x</span> {item.name}
                        </span>
                        <span className="font-mono text-gray-300">₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Order Summary */}
                  <div className="border-t border-gray-700 mt-3 pt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Subtotal</span>
                      <span className="text-gray-300">₹{order.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">GST (5%)</span>
                      <span className="text-gray-300">₹{order.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold mt-2 pt-2 border-t border-gray-700">
                      <span className="text-white">Total</span>
                      <span className="text-orange-400">₹{order.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex justify-between items-center mt-3 pt-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <span>👨‍🍳 {order.server || 'POS'}</span>
                      <span>•</span>
                      <span>🕐 {formatTime(order.timestamp)}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-medium text-white transition"
                      >
                        Start Preparing
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg text-sm font-medium text-white transition"
                      >
                        Mark Ready
                      </button>
                    )}
                    {order.status === 'ready' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'served')}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded-lg text-sm font-medium text-white transition"
                      >
                        Mark Served
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailsModal(true);
                      }}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium text-gray-300 transition flex items-center gap-1"
                    >
                      <Eye size={14} />
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Order Details</h3>
              <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Order Info */}
              <div className="bg-gray-700 rounded-lg p-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-400 text-xs">Order ID</p>
                    <p className="text-white font-mono">{selectedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Table</p>
                    <p className="text-white">{selectedOrder.tableName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Customer</p>
                    <p className="text-white">{selectedOrder.customerName || 'Walk-in'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Server</p>
                    <p className="text-white">{selectedOrder.server || 'POS'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Order Type</p>
                    <p className="text-white capitalize">{selectedOrder.orderType}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Time</p>
                    <p className="text-white">{new Date(selectedOrder.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div>
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm border-b border-gray-700 pb-2">
                      <div>
                        <span className="text-orange-400">{item.quantity}x</span>
                        <span className="text-white ml-2">{item.name}</span>
                      </div>
                      <span className="text-white font-mono">₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-700 pt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">₹{selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">GST (5%)</span>
                  <span className="text-white">₹{selectedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold mt-2 pt-2 border-t border-gray-700">
                  <span className="text-white">Total</span>
                  <span className="text-orange-400">₹{selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Status Update */}
              <div className="pt-2">
                <p className="text-sm text-gray-400 mb-2">Update Status</p>
                <div className="flex gap-2">
                  {selectedOrder.status !== 'pending' && (
                    <button
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'pending');
                        setShowDetailsModal(false);
                      }}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-700 py-2 rounded-lg text-sm font-medium text-white"
                    >
                      Set Pending
                    </button>
                  )}
                  {selectedOrder.status !== 'preparing' && (
                    <button
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'preparing');
                        setShowDetailsModal(false);
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-medium text-white"
                    >
                      Set Preparing
                    </button>
                  )}
                  {selectedOrder.status !== 'ready' && (
                    <button
                      onClick={() => {
                        updateOrderStatus(selectedOrder.id, 'ready');
                        setShowDetailsModal(false);
                      }}
                      className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg text-sm font-medium text-white"
                    >
                      Set Ready
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}