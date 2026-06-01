// app/pos/layout.tsx
'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  ChefHat,
  Package,
  Users,
  Receipt,
  Settings,
  Store,
  LogOut,
  Bell,
  Menu
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/pos/dashboard' },
  { name: 'Active Orders', icon: ShoppingBag, href: '/pos/orders' },
  { name: 'Kitchen', icon: ChefHat, href: '/pos/kitchen' },
  { name: 'Inventory', icon: Package, href: '/pos/inventory' },
  { name: 'Loyalty', icon: Users, href: '/pos/customers' },
  { name: 'Reports', icon: Receipt, href: '/pos/reports' },
  { name: 'Settings', icon: Settings, href: '/pos/settings' },
];

export default function POSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = () => {
    // Clear any user session data if stored
    localStorage.removeItem('pos_cart');
    localStorage.removeItem('pos_orders');
    localStorage.removeItem('pos_user');
    localStorage.removeItem('pos_auth_token');
    
    // Clear session storage if used
    sessionStorage.clear();
    
    // Redirect to landing page
    router.push('/');
    
    // Optional: Show logout message
    console.log('User logged out successfully');
  };

  return (
    <div className="h-screen flex overflow-hidden bg-gray-900">
      {/* Sidebar */}
      <aside 
        className={`flex flex-col bg-gray-800 border-r border-gray-700 transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-16'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg shadow-md">
              <Store className="text-white" size={20} />
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="font-bold text-white text-lg">SpiceRoute</h1>
                <p className="text-xs text-gray-400">POS System</p>
              </div>
            )}
          </div>
          {!isSidebarOpen && (
            <button onClick={() => setIsSidebarOpen(true)} className="text-gray-400 hover:text-white">
              <Menu size={18} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                {isSidebarOpen && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer - Logout Button */}
        <div className="p-3 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-gray-300 hover:bg-red-600/20 hover:text-red-400 transition group"
          >
            <LogOut size={18} className="group-hover:text-red-400" />
            {isSidebarOpen && <span className="text-sm group-hover:text-red-400">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-700 transition text-gray-300"
          >
            <Menu size={18} />
          </button>
          
          <div className="flex items-center gap-4">
            {/* Network Status */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400">Online</span>
            </div>
            
            <button className="p-2 rounded-lg hover:bg-gray-700 transition relative text-gray-300">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-3 border-l border-gray-700">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-gray-400">Manager</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}