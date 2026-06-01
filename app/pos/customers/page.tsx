// app/pos/customers/page.tsx
'use client';

import { useState } from 'react';
import {
  Users,
  Star,
  Gift,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Award,
  TrendingUp,
  Clock,
  Plus,
  Search,
  Filter,
  Crown,
  Coffee,
  Cake,
  Bell,
  MessageCircle,
  Edit,
  Trash2,
  ChevronRight
} from 'lucide-react';

interface LoyaltyCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalSpent: number;
  points: number;
  visits: number;
  lastVisit: Date;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  birthday?: string;
  preferences: string[];
  favoriteItems: string[];
}

interface Reservation {
  id: string;
  customerName: string;
  phone: string;
  date: Date;
  time: string;
  guests: number;
  tableId: string;
  status: 'confirmed' | 'waiting' | 'completed' | 'cancelled';
  specialRequest?: string;
}

// Dummy loyalty customers
const loyaltyCustomers: LoyaltyCustomer[] = [
  { id: 'C001', name: 'Rajesh Kumar', phone: '9876543210', email: 'rajesh@example.com', totalSpent: 12500, points: 1250, visits: 12, lastVisit: new Date(Date.now() - 2 * 24 * 3600000), tier: 'gold', birthday: '1990-05-15', preferences: ['Less spicy', 'Prefers corner table'], favoriteItems: ['Chicken Biryani', 'Butter Naan'] },
  { id: 'C002', name: 'Priya Sharma', phone: '9876543211', email: 'priya@example.com', totalSpent: 7800, points: 780, visits: 8, lastVisit: new Date(Date.now() - 5 * 24 * 3600000), tier: 'silver', birthday: '1988-09-22', preferences: ['Jain food', 'No onion garlic'], favoriteItems: ['Paneer Butter Masala', 'Garlic Naan'] },
  { id: 'C003', name: 'Amit Verma', phone: '9876543212', email: 'amit@example.com', totalSpent: 4500, points: 450, visits: 5, lastVisit: new Date(Date.now() - 10 * 24 * 3600000), tier: 'bronze', preferences: [], favoriteItems: ['Masala Dosa'] },
  { id: 'C004', name: 'Neha Gupta', phone: '9876543213', email: 'neha@example.com', totalSpent: 25000, points: 2500, visits: 24, lastVisit: new Date(Date.now() - 1 * 24 * 3600000), tier: 'platinum', birthday: '1995-12-10', preferences: ['Extra cheese'], favoriteItems: ['Mutton Biryani', 'Gulab Jamun'] },
  { id: 'C005', name: 'Vikram Singh', phone: '9876543214', email: 'vikram@example.com', totalSpent: 3200, points: 320, visits: 3, lastVisit: new Date(Date.now() - 15 * 24 * 3600000), tier: 'bronze', preferences: [], favoriteItems: ['Veg Fried Rice'] },
];

// Dummy reservations
const reservations: Reservation[] = [
  { id: 'R001', customerName: 'Rajesh Kumar', phone: '9876543210', date: new Date(), time: '19:30', guests: 4, tableId: 'T08', status: 'confirmed', specialRequest: 'Anniversary celebration' },
  { id: 'R002', customerName: 'Priya Sharma', phone: '9876543211', date: new Date(), time: '20:00', guests: 2, tableId: 'T12', status: 'confirmed', specialRequest: 'Window seat preferred' },
  { id: 'R003', customerName: 'Amit Verma', phone: '9876543212', date: new Date(Date.now() + 24 * 3600000), time: '13:00', guests: 6, tableId: 'T05', status: 'confirmed', specialRequest: 'Birthday celebration' },
];

const tierColors = {
  bronze: 'bg-amber-700/50 text-amber-300 border-amber-600',
  silver: 'bg-gray-500/50 text-gray-300 border-gray-400',
  gold: 'bg-yellow-600/50 text-yellow-300 border-yellow-500',
  platinum: 'bg-blue-600/50 text-blue-300 border-blue-500',
};

const tierIcons = {
  bronze: <Award size={14} />,
  silver: <Award size={14} />,
  gold: <Crown size={14} />,
  platinum: <Crown size={14} />,
};

export default function CustomersPage() {
  const [activeTab, setActiveTab] = useState<'loyalty' | 'reservations'>('loyalty');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<LoyaltyCustomer | null>(null);
  const [showPointsModal, setShowPointsModal] = useState(false);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);

  const filteredCustomers = loyaltyCustomers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  const getTierLabel = (tier: string) => {
    return tier.charAt(0).toUpperCase() + tier.slice(1);
  };

  const redeemPoints = () => {
    if (selectedCustomer && pointsToRedeem > 0 && pointsToRedeem <= selectedCustomer.points) {
      const discount = pointsToRedeem / 10; // 10 points = ₹1 discount
      alert(`Redeemed ${pointsToRedeem} points! You get ₹${discount} off on your next bill.`);
      setShowPointsModal(false);
      setPointsToRedeem(0);
    }
  };

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Users size={24} className="text-orange-400" />
              Loyalty & Reservations
            </h1>
            <p className="text-sm text-gray-400 mt-1">Manage customer loyalty points, track VIPs, and handle reservations</p>
          </div>
          <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm text-white flex items-center gap-2">
            <Plus size={16} />
            New Reservation
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('loyalty')}
            className={`px-5 py-2 text-sm font-medium transition rounded-t-lg ${
              activeTab === 'loyalty'
                ? 'bg-gray-700 text-orange-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Gift size={16} className="inline mr-2" />
            Loyalty Program
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={`px-5 py-2 text-sm font-medium transition rounded-t-lg ${
              activeTab === 'reservations'
                ? 'bg-gray-700 text-orange-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Calendar size={16} className="inline mr-2" />
            Reservations
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            placeholder={activeTab === 'loyalty' ? "Search by name or phone number..." : "Search reservations..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'loyalty' ? (
          <div className="space-y-4">
            {/* Loyalty Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={16} className="text-orange-400" />
                  <span className="text-gray-400 text-sm">Total Members</span>
                </div>
                <p className="text-2xl font-bold text-white">{loyaltyCustomers.length}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Award size={16} className="text-yellow-400" />
                  <span className="text-gray-400 text-sm">Points Issued</span>
                </div>
                <p className="text-2xl font-bold text-white">{loyaltyCustomers.reduce((sum, c) => sum + c.points, 0)}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-green-400" />
                  <span className="text-gray-400 text-sm">Total Spent</span>
                </div>
                <p className="text-2xl font-bold text-white">₹{loyaltyCustomers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={16} className="text-purple-400" />
                  <span className="text-gray-400 text-sm">Platinum Members</span>
                </div>
                <p className="text-2xl font-bold text-white">{loyaltyCustomers.filter(c => c.tier === 'platinum').length}</p>
              </div>
            </div>

            {/* Customer List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCustomers.map(customer => (
                <div key={customer.id} className="bg-gray-800 rounded-xl border border-gray-700 p-4 hover:border-gray-600 transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{customer.name}</h3>
                      <p className="text-xs text-gray-400">{customer.phone}</p>
                    </div>
                    <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${tierColors[customer.tier]}`}>
                      {tierIcons[customer.tier]}
                      {getTierLabel(customer.tier)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 mb-3 p-3 bg-gray-700/30 rounded-lg">
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Total Spent</p>
                      <p className="text-sm font-bold text-white">₹{customer.totalSpent}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Points</p>
                      <p className="text-sm font-bold text-orange-400">{customer.points}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Visits</p>
                      <p className="text-sm font-bold text-white">{customer.visits}</p>
                    </div>
                  </div>
                  
                  {customer.preferences.length > 0 && (
                    <div className="mb-2">
                      <p className="text-xs text-gray-400 mb-1">Preferences</p>
                      <div className="flex flex-wrap gap-1">
                        {customer.preferences.map((pref, idx) => (
                          <span key={idx} className="text-xs bg-gray-700 px-2 py-0.5 rounded text-gray-300">{pref}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {customer.favoriteItems.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs text-gray-400 mb-1">Favorites</p>
                      <div className="flex flex-wrap gap-1">
                        {customer.favoriteItems.map((item, idx) => (
                          <span key={idx} className="text-xs bg-orange-900/50 px-2 py-0.5 rounded text-orange-300">{item}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-700">
                    <button 
                      onClick={() => {
                        setSelectedCustomer(customer);
                        setShowPointsModal(true);
                      }}
                      className="flex-1 bg-orange-600 hover:bg-orange-700 py-1.5 rounded-lg text-xs font-medium text-white"
                    >
                      Redeem Points
                    </button>
                    <button className="flex-1 bg-gray-700 hover:bg-gray-650 py-1.5 rounded-lg text-xs text-gray-300">
                      View History
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Reservations List */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-4 border-b border-gray-700">
                <h3 className="text-white font-semibold">Today's Reservations</h3>
              </div>
              <div className="divide-y divide-gray-700">
                {reservations.map(reservation => (
                  <div key={reservation.id} className="p-4 hover:bg-gray-700/30 transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-white font-medium">{reservation.customerName}</h4>
                          <span className="text-xs text-orange-400">{reservation.tableId}</span>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{reservation.phone}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={12} /> {reservation.time}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Users size={12} /> {reservation.guests} guests
                          </span>
                        </div>
                        {reservation.specialRequest && (
                          <p className="text-xs text-yellow-400 mt-2 flex items-center gap-1">
                            <Bell size={10} /> {reservation.specialRequest}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-xs text-white">
                          Confirm
                        </button>
                        <button className="px-3 py-1 bg-gray-700 hover:bg-gray-650 rounded-lg text-xs text-gray-300">
                          Assign Table
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Redeem Points Modal */}
      {showPointsModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Redeem Points</h3>
              <button onClick={() => setShowPointsModal(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-gray-400 text-sm">Customer</p>
                <p className="text-white font-semibold">{selectedCustomer.name}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Available Points</p>
                <p className="text-2xl font-bold text-orange-400">{selectedCustomer.points} pts</p>
                <p className="text-xs text-gray-500">10 points = ₹1 discount</p>
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1">Points to Redeem</label>
                <input
                  type="number"
                  value={pointsToRedeem}
                  onChange={(e) => setPointsToRedeem(Math.min(parseInt(e.target.value) || 0, selectedCustomer.points))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white"
                  placeholder="Enter points"
                />
              </div>
              {pointsToRedeem > 0 && (
                <div className="p-3 bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-300">Discount Value</p>
                  <p className="text-xl font-bold text-green-400">₹{(pointsToRedeem / 10).toFixed(2)}</p>
                </div>
              )}
              <button
                onClick={redeemPoints}
                disabled={pointsToRedeem <= 0 || pointsToRedeem > selectedCustomer.points}
                className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded-lg font-medium text-white disabled:opacity-50"
              >
                Redeem Points
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}