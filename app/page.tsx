// app/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Store, UtensilsCrossed, Coffee, Mail, Lock, Eye, EyeOff, AlertCircle, User, ChefHat } from 'lucide-react';

// User roles and credentials
const USERS = {
  admin: {
    email: 'admin@spiceroute.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User',
    permissions: ['dashboard', 'orders', 'kitchen', 'inventory', 'customers', 'reports', 'settings']
  },
  manager: {
    email: 'manager@spiceroute.com',
    password: 'manager123',
    role: 'manager',
    name: 'Manager User',
    permissions: ['dashboard', 'orders', 'kitchen', 'inventory', 'customers', 'reports']
  },
  staff: {
    email: 'staff@spiceroute.com',
    password: 'staff123',
    role: 'staff',
    name: 'Staff User',
    permissions: ['orders', 'kitchen']  // Only KOT and orders
  },
  kitchen: {
    email: 'kitchen@spiceroute.com',
    password: 'kitchen123',
    role: 'kitchen',
    name: 'Kitchen Staff',
    permissions: ['kitchen']  // Only kitchen display
  }
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>('admin');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Find user
    const user = Object.values(USERS).find(u => u.email === email && u.password === password);

    if (user) {
      // Store user session
      localStorage.setItem('pos_user', JSON.stringify({
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions,
        loggedInAt: new Date().toISOString()
      }));
      
      // Redirect based on role or always to dashboard (dashboard will handle permissions)
      router.push('/pos/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
    
    setIsLoading(false);
  };

  const fillDemoCredentials = (role: string) => {
    const user = USERS[role as keyof typeof USERS];
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
      setSelectedRole(role);
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
            className="inline-block"
          >
            <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-2xl mx-auto">
              <Store className="text-white" size={40} />
            </div>
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mt-4">
            SpiceRoute POS
          </h1>
          <p className="text-gray-500 mt-2">Sign in to access the dashboard</p>
        </div>

        {/* Demo Credentials */}
        <div className="mb-6">
          <p className="text-xs text-gray-500 text-center mb-3">Demo Credentials (Click to auto-fill)</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => fillDemoCredentials('admin')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedRole === 'admin' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Admin
            </button>
            <button
              onClick={() => fillDemoCredentials('manager')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedRole === 'manager' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Manager
            </button>
            <button
              onClick={() => fillDemoCredentials('staff')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedRole === 'staff' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Staff (KOT Only)
            </button>
            <button
              onClick={() => fillDemoCredentials('kitchen')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                selectedRole === 'kitchen' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Kitchen Staff
            </button>
          </div>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
        >
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
                  placeholder="admin@spiceroute.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-lg font-medium hover:shadow-lg transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Role Information */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">Demo credentials for testing:</p>
            <div className="mt-2 space-y-1 text-xs text-gray-500">
              <p>📧 <strong>Admin:</strong> admin@spiceroute.com / admin123 (Full access)</p>
              <p>📧 <strong>Manager:</strong> manager@spiceroute.com / manager123 (No settings)</p>
              <p>📧 <strong>Staff:</strong> staff@spiceroute.com / staff123 (Orders only)</p>
              <p>📧 <strong>Kitchen:</strong> kitchen@spiceroute.com / kitchen123 (Kitchen only)</p>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2024 SpiceRoute POS. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}