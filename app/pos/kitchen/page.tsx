// app/pos/kitchen/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  Clock, 
  ChefHat, 
  CheckCircle, 
  Printer, 
  Eye,
  AlarmClock,
  Flame,
  Timer,
  AlertCircle,
  Filter,
  Search,
  RefreshCw,
  Bell,
  CheckSquare,
  XCircle,
  Utensils,
  Coffee,
  Pizza,
  Soup,
  Salad,
  Beef,
  Plus,
  Minus,
  Volume2
} from 'lucide-react';

interface KitchenOrderItem {
  name: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
  cookingTime?: number; // in minutes
}

interface KitchenOrder {
  id: string;
  orderId: string;
  tableId: string;
  tableName: string;
  items: KitchenOrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  priority: 'normal' | 'high' | 'urgent';
  placedAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  estimatedReadyTime?: Date;
  course: 'starter' | 'main' | 'dessert' | 'beverage';
  specialNotes?: string;
}

// Dummy kitchen orders
const dummyKitchenOrders: KitchenOrder[] = [
  {
    id: 'KIT001',
    orderId: 'ORD-001',
    tableId: 'T04',
    tableName: 'Table 4',
    items: [
      { name: 'Chicken Biryani', quantity: 2, price: 249, cookingTime: 20 },
      { name: 'Butter Naan', quantity: 3, price: 40, cookingTime: 5 },
      { name: 'Paneer Butter Masala', quantity: 1, price: 220, cookingTime: 15 },
    ],
    status: 'pending',
    priority: 'high',
    placedAt: new Date(Date.now() - 8 * 60000),
    course: 'main',
  },
  {
    id: 'KIT002',
    orderId: 'ORD-002',
    tableId: 'T07',
    tableName: 'Table 7',
    items: [
      { name: 'Masala Dosa', quantity: 2, price: 120, cookingTime: 10, specialInstructions: 'Extra crispy' },
      { name: 'Idli (2pcs)', quantity: 1, price: 60, cookingTime: 5 },
      { name: 'Sambar', quantity: 2, price: 0, cookingTime: 2 },
    ],
    status: 'preparing',
    priority: 'normal',
    placedAt: new Date(Date.now() - 25 * 60000),
    startedAt: new Date(Date.now() - 15 * 60000),
    course: 'main',
  },
  {
    id: 'KIT003',
    orderId: 'ORD-003',
    tableId: 'T12',
    tableName: 'Table 12',
    items: [
      { name: 'Mutton Biryani', quantity: 1, price: 349, cookingTime: 25 },
      { name: 'Garlic Naan', quantity: 2, price: 45, cookingTime: 5 },
      { name: 'Raita', quantity: 1, price: 50, cookingTime: 2 },
    ],
    status: 'ready',
    priority: 'urgent',
    placedAt: new Date(Date.now() - 45 * 60000),
    startedAt: new Date(Date.now() - 35 * 60000),
    completedAt: new Date(Date.now() - 5 * 60000),
    course: 'main',
  },
  {
    id: 'KIT004',
    orderId: 'ORD-004',
    tableId: 'T03',
    tableName: 'Table 3',
    items: [
      { name: 'Paneer Tikka', quantity: 1, price: 280, cookingTime: 12, specialInstructions: 'Less spicy' },
      { name: 'Spring Rolls', quantity: 2, price: 150, cookingTime: 8 },
    ],
    status: 'pending',
    priority: 'normal',
    placedAt: new Date(Date.now() - 5 * 60000),
    course: 'starter',
  },
  {
    id: 'KIT005',
    orderId: 'ORD-005',
    tableId: 'T08',
    tableName: 'Table 8',
    items: [
      { name: 'Gulab Jamun', quantity: 2, price: 80, cookingTime: 5 },
      { name: 'Ice Cream', quantity: 1, price: 70, cookingTime: 2 },
    ],
    status: 'pending',
    priority: 'normal',
    placedAt: new Date(Date.now() - 3 * 60000),
    course: 'dessert',
  },
  {
    id: 'KIT006',
    orderId: 'ORD-006',
    tableId: 'T15',
    tableName: 'Table 15',
    items: [
      { name: 'Dal Makhani', quantity: 1, price: 180, cookingTime: 15 },
      { name: 'Butter Naan', quantity: 2, price: 40, cookingTime: 5 },
    ],
    status: 'preparing',
    priority: 'high',
    placedAt: new Date(Date.now() - 30 * 60000),
    startedAt: new Date(Date.now() - 18 * 60000),
    course: 'main',
    specialNotes: 'Customer allergic to garlic',
  },
];

const courseColors = {
  starter: 'bg-blue-900/30 border-blue-700 text-blue-400',
  main: 'bg-orange-900/30 border-orange-700 text-orange-400',
  dessert: 'bg-purple-900/30 border-purple-700 text-purple-400',
  beverage: 'bg-green-900/30 border-green-700 text-green-400',
};

const priorityColors = {
  normal: 'bg-gray-700 text-gray-300',
  high: 'bg-yellow-900/50 text-yellow-400',
  urgent: 'bg-red-900/50 text-red-400',
};

export default function KitchenPage() {
  const [orders, setOrders] = useState<KitchenOrder[]>(dummyKitchenOrders);
  const [filter, setFilter] = useState<'all' | 'pending' | 'preparing' | 'ready' | 'completed'>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<KitchenOrder | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAlerts, setShowAlerts] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [alertOrders, setAlertOrders] = useState<string[]>([]);

  // Simulate new orders coming in
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add a new order every 30-45 seconds for demo
      if (Math.random() < 0.3) {
        const newOrder: KitchenOrder = {
          id: `KIT${Math.floor(Math.random() * 1000)}`,
          orderId: `ORD-${Math.floor(Math.random() * 100)}`,
          tableId: `T${Math.floor(Math.random() * 16) + 1}`,
          tableName: `Table ${Math.floor(Math.random() * 16) + 1}`,
          items: [
            { name: 'New Item', quantity: 1, price: 100, cookingTime: 10 },
          ],
          status: 'pending',
          priority: 'normal',
          placedAt: new Date(),
          course: 'main',
        };
        setOrders(prev => [newOrder, ...prev]);
        if (showAlerts && audioEnabled) {
          // Play beep sound (simulated)
          console.log('🔔 New order received!');
          setAlertOrders(prev => [...prev, newOrder.id]);
          setTimeout(() => {
            setAlertOrders(prev => prev.filter(id => id !== newOrder.id));
          }, 5000);
        }
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [showAlerts, audioEnabled]);

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return <Clock size={18} className="text-yellow-400 animate-pulse" />;
      case 'preparing': return <Flame size={18} className="text-blue-400" />;
      case 'ready': return <CheckCircle size={18} className="text-green-400" />;
      case 'completed': return <CheckSquare size={18} className="text-gray-500" />;
      default: return <Clock size={18} />;
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'pending': return 'Pending';
      case 'preparing': return 'Cooking';
      case 'ready': return 'Ready to Serve';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  const getCourseIcon = (course: string) => {
    switch(course) {
      case 'starter': return <Soup size={14} />;
      case 'main': return <Beef size={14} />;
      case 'dessert': return <Coffee size={14} />;
      case 'beverage': return <Coffee size={14} />;
      default: return <Utensils size={14} />;
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: KitchenOrder['status']) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updates: Partial<KitchenOrder> = { status: newStatus };
        if (newStatus === 'preparing' && !order.startedAt) {
          updates.startedAt = new Date();
        }
        if (newStatus === 'completed') {
          updates.completedAt = new Date();
        }
        return { ...order, ...updates };
      }
      return order;
    }));
  };

  const calculateElapsedTime = (startTime?: Date) => {
    if (!startTime) return 0;
    return Math.floor((Date.now() - new Date(startTime).getTime()) / 60000);
  };

  const calculateRemainingTime = (order: KitchenOrder) => {
    if (order.status !== 'preparing' || !order.startedAt) return null;
    const maxCookingTime = Math.max(...order.items.map(i => i.cookingTime || 0));
    const elapsed = calculateElapsedTime(order.startedAt);
    const remaining = maxCookingTime - elapsed;
    return remaining > 0 ? remaining : 0;
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesCourse = courseFilter === 'all' || order.course === courseFilter;
    const matchesSearch = searchQuery === '' || 
      order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.tableName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesCourse && matchesSearch;
  });

  const getOrderCountByStatus = () => {
    return {
      pending: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      ready: orders.filter(o => o.status === 'ready').length,
      total: orders.length,
    };
  };

  const counts = getOrderCountByStatus();

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header with Stats */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <ChefHat size={24} className="text-orange-400" />
              Kitchen Display System
            </h1>
            <p className="text-sm text-gray-400 mt-1">Real-time order management for kitchen staff</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAlerts(!showAlerts)}
              className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
                showAlerts ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-400'
              }`}
            >
              <Bell size={16} />
              Alerts {showAlerts ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="px-3 py-2 rounded-lg text-sm bg-gray-700 text-gray-300 hover:bg-gray-650 flex items-center gap-2"
            >
              <Volume2 size={16} />
              Sound {audioEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setOrders([...dummyKitchenOrders])}
              className="px-3 py-2 rounded-lg text-sm bg-gray-700 text-gray-300 hover:bg-gray-650 flex items-center gap-2"
            >
              <RefreshCw size={16} />
              Reset
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Pending</span>
              <Clock size={16} className="text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">{counts.pending}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Cooking</span>
              <Flame size={16} className="text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">{counts.preparing}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Ready</span>
              <CheckCircle size={16} className="text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">{counts.ready}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Total Today</span>
              <ChefHat size={16} className="text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">{counts.total}</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search by order ID or table..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />
          </div>
          <div className="flex gap-1">
            {['all', 'pending', 'preparing', 'ready', 'completed'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  filter === status
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                }`}
              >
                {status === 'all' ? 'All' : getStatusText(status)}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            {['all', 'starter', 'main', 'dessert', 'beverage'].map(course => (
              <button
                key={course}
                onClick={() => setCourseFilter(course)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                  courseFilter === course
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                }`}
              >
                {course === 'all' ? 'All Courses' : course.charAt(0).toUpperCase() + course.slice(1)}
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
              <ChefHat size={32} className="text-gray-600" />
            </div>
            <p className="text-gray-400">No orders in kitchen</p>
            <p className="text-sm text-gray-500 mt-1">Orders will appear here when placed</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredOrders.map(order => {
              const remainingTime = calculateRemainingTime(order);
              const isOverdue = remainingTime !== null && remainingTime <= 0;
              const isAlert = alertOrders.includes(order.id);
              
              return (
                <div
                  key={order.id}
                  className={`bg-gray-800 rounded-xl border transition-all ${
                    isAlert 
                      ? 'border-yellow-500 ring-2 ring-yellow-500/50 animate-pulse' 
                      : order.status === 'ready' 
                        ? 'border-green-600' 
                        : 'border-gray-700'
                  } hover:border-gray-600`}
                >
                  {/* Order Header */}
                  <div className="p-4 border-b border-gray-700">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">Order</span>
                          <span className="font-mono font-bold text-white">{order.orderId}</span>
                          {order.priority !== 'normal' && (
                            <span className={`text-xs px-2 py-0.5 rounded ${priorityColors[order.priority]}`}>
                              {order.priority.toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-orange-400 font-medium">{order.tableName}</span>
                          <span className="text-gray-600">•</span>
                          <span className={`text-xs px-2 py-0.5 rounded ${courseColors[order.course]}`}>
                            {getCourseIcon(order.course)} {order.course}
                          </span>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        order.status === 'pending' ? 'bg-yellow-900/50 text-yellow-400' :
                        order.status === 'preparing' ? 'bg-blue-900/50 text-blue-400' :
                        order.status === 'ready' ? 'bg-green-900/50 text-green-400' :
                        'bg-gray-700 text-gray-400'
                      }`}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </div>
                    </div>
                    
                    {/* Timer */}
                    {order.status === 'preparing' && (
                      <div className="mt-2 flex items-center gap-2">
                        <Timer size={14} className={isOverdue ? 'text-red-400' : 'text-gray-400'} />
                        <span className={`text-sm font-mono ${isOverdue ? 'text-red-400 animate-pulse' : 'text-gray-300'}`}>
                          {remainingTime !== null ? `${remainingTime} min remaining` : 'Cooking...'}
                        </span>
                      </div>
                    )}
                    
                    {order.status === 'pending' && (
                      <div className="mt-2 flex items-center gap-2 text-gray-500 text-xs">
                        <Clock size={12} />
                        <span>Waiting: {Math.floor((Date.now() - new Date(order.placedAt).getTime()) / 60000)} min</span>
                      </div>
                    )}
                  </div>

                  {/* Order Items */}
                  <div className="p-4">
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-orange-400 font-medium">{item.quantity}x</span>
                              <span className="text-white text-sm">{item.name}</span>
                            </div>
                            {item.specialInstructions && (
                              <p className="text-xs text-yellow-400 mt-1 ml-6">
                                ⚠️ {item.specialInstructions}
                              </p>
                            )}
                          </div>
                          {item.cookingTime && (
                            <div className="text-xs text-gray-500 flex items-center gap-1">
                              <Timer size={10} />
                              {item.cookingTime} min
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {order.specialNotes && (
                      <div className="mt-3 p-2 bg-red-900/30 rounded-lg border border-red-700">
                        <p className="text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle size={12} />
                          {order.specialNotes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="p-4 pt-0 flex gap-2">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-medium text-white transition flex items-center justify-center gap-2"
                      >
                        <Flame size={14} />
                        Start Cooking
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg text-sm font-medium text-white transition flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={14} />
                        Mark Ready
                      </button>
                    )}
                    {order.status === 'ready' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded-lg text-sm font-medium text-white transition flex items-center justify-center gap-2"
                      >
                        <CheckSquare size={14} />
                        Complete
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailsModal(true);
                      }}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium text-gray-300 transition"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Kitchen Order Details</h3>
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
                    <p className="text-white font-mono">{selectedOrder.orderId}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Table</p>
                    <p className="text-white">{selectedOrder.tableName}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Priority</p>
                    <p className="text-white capitalize">{selectedOrder.priority}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Course</p>
                    <p className="text-white capitalize">{selectedOrder.course}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Placed At</p>
                    <p className="text-white">{selectedOrder.placedAt.toLocaleTimeString()}</p>
                  </div>
                  {selectedOrder.startedAt && (
                    <div>
                      <p className="text-gray-400 text-xs">Started At</p>
                      <p className="text-white">{new Date(selectedOrder.startedAt).toLocaleTimeString()}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Items with detailed timing */}
              <div>
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Items to Prepare</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="border-b border-gray-700 pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-orange-400 font-bold">{item.quantity}x</span>
                            <span className="text-white font-medium">{item.name}</span>
                          </div>
                          {item.specialInstructions && (
                            <p className="text-xs text-yellow-400 mt-1 ml-6">📝 {item.specialInstructions}</p>
                          )}
                        </div>
                        {item.cookingTime && (
                          <div className="text-right">
                            <span className="text-xs text-gray-400">Cooking time</span>
                            <p className="text-white font-mono text-sm">{item.cookingTime} min</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Notes */}
              {selectedOrder.specialNotes && (
                <div className="bg-red-900/30 rounded-lg p-3 border border-red-700">
                  <p className="text-sm text-red-400 flex items-center gap-2">
                    <AlertCircle size={16} />
                    {selectedOrder.specialNotes}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex gap-2">
                {selectedOrder.status === 'pending' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'preparing');
                      setShowDetailsModal(false);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium text-white"
                  >
                    Start Cooking
                  </button>
                )}
                {selectedOrder.status === 'preparing' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'ready');
                      setShowDetailsModal(false);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg font-medium text-white"
                  >
                    Mark Ready
                  </button>
                )}
                {selectedOrder.status === 'ready' && (
                  <button
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, 'completed');
                      setShowDetailsModal(false);
                    }}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-medium text-white"
                  >
                    Complete Order
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}