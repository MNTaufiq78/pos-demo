// app/pos/settings/page.tsx
'use client';

import { useState } from 'react';
import {
  Settings,
  Store,
  Printer,
  Receipt,
  Bell,
  Shield,
  Users,
  DollarSign,
  Clock,
  Globe,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Package,
  Truck,
  User,
  Key,
  Save,
  Edit,
  Check,
  X,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';

interface RestaurantInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  gstNumber: string;
  fssaiNumber: string;
  currency: string;
  timezone: string;
}

interface PrinterSettings {
  enabled: boolean;
  printerName: string;
  paperSize: '58mm' | '80mm';
  copies: number;
  autoPrint: boolean;
}

interface TaxSettings {
  gstRate: number;
  serviceCharge: number;
  packagingCharge: number;
  includeTaxInPrice: boolean;
}

interface UserProfile {
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  language: 'en' | 'hi' | 'ta';
  theme: 'light' | 'dark' | 'system';
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<'restaurant' | 'printer' | 'tax' | 'users' | 'notifications'>('restaurant');
  const [restaurantInfo, setRestaurantInfo] = useState<RestaurantInfo>({
    name: 'SpiceRoute Restaurant',
    email: 'contact@spiceroute.com',
    phone: '+91 98765 43210',
    address: '123, Food Street, Andheri East, Mumbai - 400069',
    gstNumber: '27AAACA1234B1Z',
    fssaiNumber: '11521034000321',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
  });
  
  const [printerSettings, setPrinterSettings] = useState<PrinterSettings>({
    enabled: true,
    printerName: 'Epson TM-T20',
    paperSize: '80mm',
    copies: 1,
    autoPrint: true,
  });
  
  const [taxSettings, setTaxSettings] = useState<TaxSettings>({
    gstRate: 5,
    serviceCharge: 0,
    packagingCharge: 10,
    includeTaxInPrice: false,
  });
  
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'John Doe',
    email: 'john@spiceroute.com',
    role: 'admin',
    language: 'en',
    theme: 'dark',
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleSaveSettings = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const sections = [
    { id: 'restaurant', label: 'Restaurant Info', icon: Store },
    { id: 'printer', label: 'Printer & Billing', icon: Printer },
    { id: 'tax', label: 'Tax & Charges', icon: Receipt },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Settings size={24} className="text-orange-400" />
              System Settings
            </h1>
            <p className="text-sm text-gray-400 mt-1">Configure restaurant, printer, tax, and user preferences</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300 flex items-center gap-2"
            >
              {isEditing ? <X size={16} /> : <Edit size={16} />}
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
            {isEditing && (
              <button
                onClick={() => {
                  handleSaveSettings();
                  setIsEditing(false);
                }}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm text-white flex items-center gap-2"
              >
                <Save size={16} />
                Save Changes
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Settings Navigation */}
      <div className="bg-gray-800 border-b border-gray-700 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition border-b-2 whitespace-nowrap ${
                activeSection === section.id
                  ? 'border-orange-500 text-orange-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <section.icon size={16} />
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeSection === 'restaurant' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Store size={18} className="text-orange-400" />
                  Restaurant Information
                </h3>
                <p className="text-sm text-gray-400 mt-1">Basic business details and contact information</p>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Restaurant Name</label>
                    <input
                      type="text"
                      value={restaurantInfo.name}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, name: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={restaurantInfo.email}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, email: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={restaurantInfo.phone}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, phone: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Currency</label>
                    <select
                      value={restaurantInfo.currency}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, currency: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    >
                      <option value="INR">Indian Rupee (₹)</option>
                      <option value="USD">US Dollar ($)</option>
                      <option value="EUR">Euro (€)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Address</label>
                  <textarea
                    value={restaurantInfo.address}
                    onChange={(e) => setRestaurantInfo({ ...restaurantInfo, address: e.target.value })}
                    disabled={!isEditing}
                    rows={2}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">GST Number</label>
                    <input
                      type="text"
                      value={restaurantInfo.gstNumber}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, gstNumber: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">FSSAI Number</label>
                    <input
                      type="text"
                      value={restaurantInfo.fssaiNumber}
                      onChange={(e) => setRestaurantInfo({ ...restaurantInfo, fssaiNumber: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'printer' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Printer size={18} className="text-orange-400" />
                  Receipt Printer Settings
                </h3>
                <p className="text-sm text-gray-400 mt-1">Configure thermal receipt printer for billing</p>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Enable Receipt Printing</p>
                    <p className="text-xs text-gray-400">Print receipts automatically after payment</p>
                  </div>
                  <button
                    onClick={() => isEditing && setPrinterSettings({ ...printerSettings, enabled: !printerSettings.enabled })}
                    className={`w-12 h-6 rounded-full transition ${printerSettings.enabled ? 'bg-orange-500' : 'bg-gray-600'} ${!isEditing && 'opacity-50 cursor-not-allowed'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 transform ${printerSettings.enabled ? 'translate-x-6' : 'translate-x-1'} mt-0.5`} />
                  </button>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Printer Name</label>
                  <select
                    value={printerSettings.printerName}
                    onChange={(e) => setPrinterSettings({ ...printerSettings, printerName: e.target.value })}
                    disabled={!isEditing}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                  >
                    <option>Epson TM-T20</option>
                    <option>Epson TM-T88</option>
                    <option>Star TSP650</option>
                    <option>USB Thermal Printer</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Paper Size</label>
                    <select
                      value={printerSettings.paperSize}
                      onChange={(e) => setPrinterSettings({ ...printerSettings, paperSize: e.target.value as any })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    >
                      <option value="58mm">58mm (Standard)</option>
                      <option value="80mm">80mm (Large)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Number of Copies</label>
                    <select
                      value={printerSettings.copies}
                      onChange={(e) => setPrinterSettings({ ...printerSettings, copies: parseInt(e.target.value) })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    >
                      <option value={1}>1 Copy</option>
                      <option value={2}>2 Copies</option>
                      <option value={3}>3 Copies</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'tax' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Receipt size={18} className="text-orange-400" />
                  Tax & Charges Configuration
                </h3>
                <p className="text-sm text-gray-400 mt-1">Set GST rates, service charges, and additional fees</p>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">GST Rate (%)</label>
                    <input
                      type="number"
                      value={taxSettings.gstRate}
                      onChange={(e) => setTaxSettings({ ...taxSettings, gstRate: parseFloat(e.target.value) })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Service Charge (%)</label>
                    <input
                      type="number"
                      value={taxSettings.serviceCharge}
                      onChange={(e) => setTaxSettings({ ...taxSettings, serviceCharge: parseFloat(e.target.value) })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Packaging Charge (₹)</label>
                    <input
                      type="number"
                      value={taxSettings.packagingCharge}
                      onChange={(e) => setTaxSettings({ ...taxSettings, packagingCharge: parseFloat(e.target.value) })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Include Tax in Price</p>
                    <p className="text-xs text-gray-400">Show prices including GST</p>
                  </div>
                  <button
                    onClick={() => isEditing && setTaxSettings({ ...taxSettings, includeTaxInPrice: !taxSettings.includeTaxInPrice })}
                    className={`w-12 h-6 rounded-full transition ${taxSettings.includeTaxInPrice ? 'bg-orange-500' : 'bg-gray-600'} ${!isEditing && 'opacity-50 cursor-not-allowed'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 transform ${taxSettings.includeTaxInPrice ? 'translate-x-6' : 'translate-x-1'} mt-0.5`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'users' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <User size={18} className="text-orange-400" />
                  User Profile & Preferences
                </h3>
                <p className="text-sm text-gray-400 mt-1">Manage your account settings and preferences</p>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Role</label>
                    <select
                      value={userProfile.role}
                      onChange={(e) => setUserProfile({ ...userProfile, role: e.target.value as any })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    >
                      <option value="admin">Administrator</option>
                      <option value="manager">Manager</option>
                      <option value="staff">Staff</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Language</label>
                    <select
                      value={userProfile.language}
                      onChange={(e) => setUserProfile({ ...userProfile, language: e.target.value as any })}
                      disabled={!isEditing}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white disabled:opacity-60"
                    >
                      <option value="en">English</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                      <option value="ta">தமிழ் (Tamil)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Theme</label>
                  <div className="flex gap-3">
                    {['light', 'dark', 'system'].map(theme => (
                      <button
                        key={theme}
                        onClick={() => isEditing && setUserProfile({ ...userProfile, theme: theme as any })}
                        className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition ${
                          userProfile.theme === theme
                            ? 'bg-orange-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                        } ${!isEditing && 'opacity-50 cursor-not-allowed'}`}
                      >
                        {theme === 'light' && <Sun size={16} />}
                        {theme === 'dark' && <Moon size={16} />}
                        {theme === 'system' && <Monitor size={16} />}
                        {theme.charAt(0).toUpperCase() + theme.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'notifications' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Bell size={18} className="text-orange-400" />
                  Notification Preferences
                </h3>
                <p className="text-sm text-gray-400 mt-1">Configure system alerts and reminders</p>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Low Stock Alerts</p>
                    <p className="text-xs text-gray-400">Get notified when inventory is running low</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-orange-500 transition">
                    <div className="w-5 h-5 bg-white rounded-full transition-transform translate-x-6 mt-0.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">New Order Alerts</p>
                    <p className="text-xs text-gray-400">Sound and popup for new orders</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-orange-500 transition">
                    <div className="w-5 h-5 bg-white rounded-full transition-transform translate-x-6 mt-0.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Daily Sales Report</p>
                    <p className="text-xs text-gray-400">Email summary of daily performance</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-gray-600 transition">
                    <div className="w-5 h-5 bg-white rounded-full transition-transform translate-x-1 mt-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save Success Toast */}
      {showSaveSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <Check size={16} />
          Settings saved successfully!
        </div>
      )}
    </div>
  );
}