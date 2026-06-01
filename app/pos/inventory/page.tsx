// app/pos/inventory/page.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Package,
  Search,
  Plus,
  Minus,
  Edit,
  Trash2,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Filter,
  Download,
  Upload,
  RefreshCw,
  ShoppingCart,
  Truck,
  Calendar,
  DollarSign,
  Warehouse,
  Box,
  Layers,
  Clock,
  Eye,
  X,
  Save,
  Printer
} from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  supplier: string;
  lastUpdated: Date;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  reorderQuantity?: number;
}

interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: 'in' | 'out';
  quantity: number;
  reason: string;
  timestamp: Date;
  userId: string;
}

// Dummy inventory data
const dummyInventory: InventoryItem[] = [
  { id: 'INV001', name: 'Basmati Rice', category: 'Grains', unit: 'kg', currentStock: 45, minStock: 20, maxStock: 100, unitPrice: 85, supplier: 'Bulk Mart', lastUpdated: new Date(), status: 'in-stock', reorderQuantity: 50 },
  { id: 'INV002', name: 'Chicken (Fresh)', category: 'Meat', unit: 'kg', currentStock: 12, minStock: 10, maxStock: 50, unitPrice: 220, supplier: 'Fresh Foods', lastUpdated: new Date(), status: 'in-stock', reorderQuantity: 20 },
  { id: 'INV003', name: 'Paneer', category: 'Dairy', unit: 'kg', currentStock: 8, minStock: 5, maxStock: 30, unitPrice: 320, supplier: 'Dairy Fresh', lastUpdated: new Date(), status: 'in-stock', reorderQuantity: 15 },
  { id: 'INV004', name: 'Tomatoes', category: 'Vegetables', unit: 'kg', currentStock: 3, minStock: 5, maxStock: 25, unitPrice: 40, supplier: 'Green Farms', lastUpdated: new Date(), status: 'low-stock', reorderQuantity: 10 },
  { id: 'INV005', name: 'Onions', category: 'Vegetables', unit: 'kg', currentStock: 2, minStock: 5, maxStock: 30, unitPrice: 35, supplier: 'Green Farms', lastUpdated: new Date(), status: 'low-stock', reorderQuantity: 15 },
  { id: 'INV006', name: 'Ginger Garlic Paste', category: 'Spices', unit: 'kg', currentStock: 1.5, minStock: 2, maxStock: 10, unitPrice: 180, supplier: 'Spice World', lastUpdated: new Date(), status: 'low-stock', reorderQuantity: 5 },
  { id: 'INV007', name: 'Cooking Oil', category: 'Oils', unit: 'litre', currentStock: 25, minStock: 15, maxStock: 60, unitPrice: 120, supplier: 'Oil Express', lastUpdated: new Date(), status: 'in-stock', reorderQuantity: 30 },
  { id: 'INV008', name: 'Butter', category: 'Dairy', unit: 'kg', currentStock: 4, minStock: 3, maxStock: 15, unitPrice: 450, supplier: 'Dairy Fresh', lastUpdated: new Date(), status: 'in-stock', reorderQuantity: 8 },
  { id: 'INV009', name: 'Cream', category: 'Dairy', unit: 'litre', currentStock: 2, minStock: 2, maxStock: 10, unitPrice: 280, supplier: 'Dairy Fresh', lastUpdated: new Date(), status: 'low-stock', reorderQuantity: 5 },
  { id: 'INV010', name: 'Coriander Powder', category: 'Spices', unit: 'kg', currentStock: 0.5, minStock: 1, maxStock: 5, unitPrice: 220, supplier: 'Spice World', lastUpdated: new Date(), status: 'out-of-stock', reorderQuantity: 3 },
];

// Dummy stock movements
const dummyMovements: StockMovement[] = [
  { id: 'MOV001', itemId: 'INV001', itemName: 'Basmati Rice', type: 'in', quantity: 50, reason: 'Purchase Order #PO001', timestamp: new Date(Date.now() - 2 * 24 * 3600000), userId: 'Admin' },
  { id: 'MOV002', itemId: 'INV002', itemName: 'Chicken (Fresh)', type: 'out', quantity: 8, reason: 'Kitchen Consumption', timestamp: new Date(Date.now() - 1 * 24 * 3600000), userId: 'Kitchen' },
  { id: 'MOV003', itemId: 'INV004', itemName: 'Tomatoes', type: 'out', quantity: 2, reason: 'Wastage', timestamp: new Date(Date.now() - 12 * 3600000), userId: 'Kitchen' },
  { id: 'MOV004', itemId: 'INV001', itemName: 'Basmati Rice', type: 'out', quantity: 5, reason: 'Kitchen Consumption', timestamp: new Date(Date.now() - 6 * 3600000), userId: 'Kitchen' },
];

const categories = ['All', 'Grains', 'Meat', 'Dairy', 'Vegetables', 'Spices', 'Oils', 'Beverages'];

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>(dummyInventory);
  const [movements, setMovements] = useState<StockMovement[]>(dummyMovements);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [showMovementModal, setShowMovementModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [adjustQuantity, setAdjustQuantity] = useState(0);
  const [adjustReason, setAdjustReason] = useState('');
  const [adjustType, setAdjustType] = useState<'in' | 'out'>('in');
  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({});
  const [activeTab, setActiveTab] = useState<'inventory' | 'movements'>('inventory');

  // Calculate stats
  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(i => i.status === 'low-stock').length;
  const outOfStockItems = inventory.filter(i => i.status === 'out-of-stock').length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);

  // Filter inventory
  const filteredInventory = inventory.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'in-stock': return { color: 'bg-green-900/50 text-green-400 border-green-700', icon: <CheckCircle size={12} />, text: 'In Stock' };
      case 'low-stock': return { color: 'bg-yellow-900/50 text-yellow-400 border-yellow-700', icon: <AlertTriangle size={12} />, text: 'Low Stock' };
      case 'out-of-stock': return { color: 'bg-red-900/50 text-red-400 border-red-700', icon: <AlertTriangle size={12} />, text: 'Out of Stock' };
      default: return { color: 'bg-gray-700 text-gray-300', icon: null, text: 'Unknown' };
    }
  };

  const updateStock = (itemId: string, quantity: number, type: 'in' | 'out', reason: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === itemId) {
        let newStock = item.currentStock;
        if (type === 'in') {
          newStock = item.currentStock + quantity;
        } else {
          newStock = Math.max(0, item.currentStock - quantity);
        }
        
        let newStatus: 'in-stock' | 'low-stock' | 'out-of-stock' = 'in-stock';
        if (newStock <= 0) newStatus = 'out-of-stock';
        else if (newStock < item.minStock) newStatus = 'low-stock';
        
        return { ...item, currentStock: newStock, status: newStatus, lastUpdated: new Date() };
      }
      return item;
    }));
    
    // Add movement record
    if (selectedItem) {
      const newMovement: StockMovement = {
        id: `MOV${Date.now()}`,
        itemId: selectedItem.id,
        itemName: selectedItem.name,
        type,
        quantity,
        reason,
        timestamp: new Date(),
        userId: 'Admin',
      };
      setMovements(prev => [newMovement, ...prev]);
    }
    
    setShowAdjustModal(false);
    setAdjustQuantity(0);
    setAdjustReason('');
  };

  const addNewItem = () => {
    if (newItem.name && newItem.category && newItem.unitPrice) {
      const newId = `INV${String(inventory.length + 1).padStart(3, '0')}`;
      const item: InventoryItem = {
        id: newId,
        name: newItem.name || '',
        category: newItem.category || 'Other',
        unit: newItem.unit || 'kg',
        currentStock: newItem.currentStock || 0,
        minStock: newItem.minStock || 5,
        maxStock: newItem.maxStock || 50,
        unitPrice: newItem.unitPrice || 0,
        supplier: newItem.supplier || 'Unknown',
        lastUpdated: new Date(),
        status: (newItem.currentStock || 0) <= 0 ? 'out-of-stock' : (newItem.currentStock || 0) < (newItem.minStock || 5) ? 'low-stock' : 'in-stock',
      };
      setInventory(prev => [item, ...prev]);
      setShowAddModal(false);
      setNewItem({});
    }
  };

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Package size={24} className="text-orange-400" />
              Inventory Management
            </h1>
            <p className="text-sm text-gray-400 mt-1">Track stock levels, manage suppliers, and monitor consumption</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm font-medium text-white flex items-center gap-2"
            >
              <Plus size={16} />
              Add Item
            </button>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300 flex items-center gap-2">
              <Download size={16} />
              Export
            </button>
            <button onClick={() => setInventory([...dummyInventory])} className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300">
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Total Items</span>
              <Package size={16} className="text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">{totalItems}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Low Stock Alert</span>
              <AlertTriangle size={16} className="text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-yellow-400 mt-1">{lowStockItems}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Out of Stock</span>
              <AlertTriangle size={16} className="text-red-400" />
            </div>
            <p className="text-2xl font-bold text-red-400 mt-1">{outOfStockItems}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Inventory Value</span>
              <DollarSign size={16} className="text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white mt-1">₹{totalValue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 border-b border-gray-700 px-6">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-5 py-3 text-sm font-medium transition border-b-2 ${
              activeTab === 'inventory'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <Box size={16} className="inline mr-2" />
            Stock Inventory
          </button>
          <button
            onClick={() => setActiveTab('movements')}
            className={`px-5 py-3 text-sm font-medium transition border-b-2 ${
              activeTab === 'movements'
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <Layers size={16} className="inline mr-2" />
            Stock Movements
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search items by name or supplier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />
          </div>
          {activeTab === 'inventory' && (
            <div className="flex gap-1 overflow-x-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'inventory' ? (
          filteredInventory.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package size={32} className="text-gray-600" />
              </div>
              <p className="text-gray-400">No inventory items found</p>
              <button onClick={() => setShowAddModal(true)} className="mt-4 text-orange-400 hover:text-orange-300">
                + Add your first item
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredInventory.map(item => {
                const status = getStatusBadge(item.status);
                const stockPercentage = (item.currentStock / item.maxStock) * 100;
                
                return (
                  <div key={item.id} className="bg-gray-800 rounded-xl border border-gray-700 p-4 hover:border-gray-600 transition">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-white font-semibold">{item.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{item.category} • {item.unit}</p>
                      </div>
                      <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${status.color}`}>
                        {status.icon}
                        {status.text}
                      </span>
                    </div>
                    
                    {/* Stock Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Stock Level</span>
                        <span>{item.currentStock} / {item.maxStock} {item.unit}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            stockPercentage < 20 ? 'bg-red-500' : stockPercentage < 50 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(100, stockPercentage)}%` }}
                        />
                      </div>
                      {item.currentStock < item.minStock && (
                        <p className="text-xs text-yellow-400 mt-1 flex items-center gap-1">
                          <AlertTriangle size={10} />
                          Reorder when below {item.minStock} {item.unit}
                        </p>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                      <div>
                        <p className="text-gray-500 text-xs">Unit Price</p>
                        <p className="text-white font-medium">₹{item.unitPrice}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Supplier</p>
                        <p className="text-white text-sm truncate">{item.supplier}</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedItem(item);
                          setAdjustType('in');
                          setShowAdjustModal(true);
                        }}
                        className="flex-1 bg-green-600 hover:bg-green-700 py-1.5 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1"
                      >
                        <Plus size={12} />
                        Add Stock
                      </button>
                      <button
                        onClick={() => {
                          setSelectedItem(item);
                          setAdjustType('out');
                          setShowAdjustModal(true);
                        }}
                        className="flex-1 bg-red-600 hover:bg-red-700 py-1.5 rounded-lg text-xs font-medium text-white flex items-center justify-center gap-1"
                      >
                        <Minus size={12} />
                        Remove
                      </button>
                      <button className="p-1.5 bg-gray-700 hover:bg-gray-650 rounded-lg">
                        <Eye size={14} className="text-gray-300" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          // Stock Movements Tab
          movements.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layers size={32} className="text-gray-600" />
              </div>
              <p className="text-gray-400">No stock movements recorded</p>
            </div>
          ) : (
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-700 border-b border-gray-600">
                  <tr>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">Date & Time</th>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">Item</th>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">Type</th>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">Quantity</th>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">Reason</th>
                    <th className="text-left p-3 text-xs font-medium text-gray-300">User</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {movements.map(movement => (
                    <tr key={movement.id} className="hover:bg-gray-700/50 transition">
                      <td className="p-3 text-sm text-gray-300">
                        {new Date(movement.timestamp).toLocaleString()}
                      </td>
                      <td className="p-3 text-sm text-white font-medium">{movement.itemName}</td>
                      <td className="p-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          movement.type === 'in' 
                            ? 'bg-green-900/50 text-green-400' 
                            : 'bg-red-900/50 text-red-400'
                        }`}>
                          {movement.type === 'in' ? 'Stock In' : 'Stock Out'}
                        </span>
                      </td>
                      <td className="p-3 text-sm text-white">{movement.quantity}</td>
                      <td className="p-3 text-sm text-gray-400">{movement.reason}</td>
                      <td className="p-3 text-sm text-gray-400">{movement.userId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>

      {/* Adjust Stock Modal */}
      {showAdjustModal && selectedItem && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">
                {adjustType === 'in' ? 'Add Stock' : 'Remove Stock'} - {selectedItem.name}
              </h3>
              <button onClick={() => setShowAdjustModal(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Current Stock</label>
                <p className="text-2xl font-bold text-white">{selectedItem.currentStock} {selectedItem.unit}</p>
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Quantity to {adjustType === 'in' ? 'Add' : 'Remove'}</label>
                <input
                  type="number"
                  value={adjustQuantity}
                  onChange={(e) => setAdjustQuantity(parseFloat(e.target.value) || 0)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Reason</label>
                <input
                  type="text"
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="e.g., Purchase order, Wastage, Kitchen consumption"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                />
              </div>
              <button
                onClick={() => updateStock(selectedItem.id, adjustQuantity, adjustType, adjustReason)}
                disabled={adjustQuantity <= 0}
                className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded-lg font-medium text-white disabled:opacity-50"
              >
                Confirm {adjustType === 'in' ? 'Addition' : 'Removal'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Add New Inventory Item</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1">Item Name *</label>
                <input
                  type="text"
                  value={newItem.name || ''}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Category</label>
                <select
                  value={newItem.category || 'Other'}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                >
                  {categories.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Unit</label>
                  <input
                    type="text"
                    value={newItem.unit || 'kg'}
                    onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Unit Price (₹)</label>
                  <input
                    type="number"
                    value={newItem.unitPrice || ''}
                    onChange={(e) => setNewItem({ ...newItem, unitPrice: parseFloat(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Initial Stock</label>
                  <input
                    type="number"
                    value={newItem.currentStock || 0}
                    onChange={(e) => setNewItem({ ...newItem, currentStock: parseFloat(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Min Stock Alert</label>
                  <input
                    type="number"
                    value={newItem.minStock || 5}
                    onChange={(e) => setNewItem({ ...newItem, minStock: parseFloat(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Supplier</label>
                <input
                  type="text"
                  value={newItem.supplier || ''}
                  onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                />
              </div>
              <button
                onClick={addNewItem}
                disabled={!newItem.name}
                className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded-lg font-medium text-white disabled:opacity-50"
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}