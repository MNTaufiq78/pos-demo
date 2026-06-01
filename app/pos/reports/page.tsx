// app/pos/reports/page.tsx
'use client';

import { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingBag,
  Calendar,
  Download,
  Printer,
  Filter,
  Eye,
  ChevronDown,
  Package,
  Clock,
  Award,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw
} from 'lucide-react';

interface SalesData {
  date: string;
  sales: number;
  orders: number;
  averageOrderValue: number;
}

interface TopItem {
  name: string;
  quantity: number;
  revenue: number;
  percentage: number;
}

interface HourlySales {
  hour: string;
  sales: number;
  orders: number;
}

// Dummy report data
const weeklySales: SalesData[] = [
  { date: 'Mon', sales: 12450, orders: 48, averageOrderValue: 259 },
  { date: 'Tue', sales: 11320, orders: 42, averageOrderValue: 269 },
  { date: 'Wed', sales: 14890, orders: 56, averageOrderValue: 266 },
  { date: 'Thu', sales: 13560, orders: 51, averageOrderValue: 266 },
  { date: 'Fri', sales: 18750, orders: 68, averageOrderValue: 276 },
  { date: 'Sat', sales: 22450, orders: 82, averageOrderValue: 274 },
  { date: 'Sun', sales: 19820, orders: 73, averageOrderValue: 271 },
];

const monthlySales: SalesData[] = [
  { date: 'Week 1', sales: 85200, orders: 312, averageOrderValue: 273 },
  { date: 'Week 2', sales: 91800, orders: 335, averageOrderValue: 274 },
  { date: 'Week 3', sales: 87900, orders: 321, averageOrderValue: 274 },
  { date: 'Week 4', sales: 94500, orders: 348, averageOrderValue: 272 },
];

const topItems: TopItem[] = [
  { name: 'Chicken Biryani', quantity: 245, revenue: 61005, percentage: 18 },
  { name: 'Butter Chicken', quantity: 189, revenue: 52920, percentage: 15 },
  { name: 'Paneer Butter Masala', quantity: 167, revenue: 36740, percentage: 11 },
  { name: 'Garlic Naan', quantity: 342, revenue: 15390, percentage: 5 },
  { name: 'Masala Dosa', quantity: 156, revenue: 18720, percentage: 6 },
  { name: 'Mutton Biryani', quantity: 98, revenue: 34202, percentage: 10 },
];

const hourlySales: HourlySales[] = [
  { hour: '11AM', sales: 3200, orders: 12 },
  { hour: '12PM', sales: 5800, orders: 22 },
  { hour: '1PM', sales: 7200, orders: 28 },
  { hour: '2PM', sales: 4500, orders: 17 },
  { hour: '7PM', sales: 6800, orders: 26 },
  { hour: '8PM', sales: 8900, orders: 34 },
  { hour: '9PM', sales: 7500, orders: 29 },
  { hour: '10PM', sales: 4200, orders: 16 },
];

const categoryBreakdown = [
  { category: 'Biryani', sales: 125000, percentage: 35 },
  { category: 'Curries', sales: 85000, percentage: 24 },
  { category: 'Breads', sales: 35000, percentage: 10 },
  { category: 'South Indian', sales: 28000, percentage: 8 },
  { category: 'Beverages', sales: 25000, percentage: 7 },
  { category: 'Desserts', sales: 22000, percentage: 6 },
  { category: 'Others', sales: 36000, percentage: 10 },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [reportType, setReportType] = useState<'sales' | 'items' | 'category'>('sales');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const salesData = period === 'weekly' ? weeklySales : monthlySales;
  
  const totalSales = salesData.reduce((sum, d) => sum + d.sales, 0);
  const totalOrders = salesData.reduce((sum, d) => sum + d.orders, 0);
  const averageOrder = totalSales / totalOrders;
  const maxSalesDay = salesData.reduce((max, d) => d.sales > max.sales ? d : max, salesData[0]);

  return (
    <div className="h-full bg-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <BarChart3 size={24} className="text-orange-400" />
              Reports & Analytics
            </h1>
            <p className="text-sm text-gray-400 mt-1">Sales insights, performance metrics, and business analytics</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300 flex items-center gap-2">
              <Download size={16} />
              Export Report
            </button>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300 flex items-center gap-2">
              <Printer size={16} />
              Print
            </button>
            <button className="px-4 py-2 bg-gray-700 hover:bg-gray-650 rounded-lg text-sm text-gray-300">
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {/* Date Range Selector */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <div className="flex gap-2">
            {['daily', 'weekly', 'monthly'].map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                  period === p
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-650'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {['sales', 'items', 'category'].map(rt => (
              <button
                key={rt}
                onClick={() => setReportType(rt as any)}
                className={`px-4 py-2 rounded-lg text-sm capitalize transition ${
                  reportType === rt
                    ? 'bg-gray-700 text-white border border-gray-600'
                    : 'bg-gray-800 text-gray-400 hover:text-gray-300'
                }`}
              >
                {rt === 'sales' ? 'Sales Report' : rt === 'items' ? 'Top Items' : 'Category Analysis'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 p-6 bg-gray-900 border-b border-gray-800">
        <div className="bg-gradient-to-br from-gray-800 to-gray-800/50 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">₹{totalSales.toLocaleString()}</p>
              <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                <ArrowUpRight size={12} /> +12.5% from last {period}
              </p>
            </div>
            <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center">
              <DollarSign className="text-orange-400" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-gray-800/50 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-white mt-1">{totalOrders}</p>
              <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                <ArrowUpRight size={12} /> +8.3% from last {period}
              </p>
            </div>
            <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
              <ShoppingBag className="text-blue-400" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-gray-800/50 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Average Order Value</p>
              <p className="text-2xl font-bold text-white mt-1">₹{Math.round(averageOrder)}</p>
              <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                <ArrowUpRight size={12} /> +3.2% from last {period}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="text-purple-400" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-gray-800 to-gray-800/50 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Peak Day</p>
              <p className="text-xl font-bold text-white mt-1">{maxSalesDay.date}</p>
              <p className="text-sm text-orange-400 mt-1">₹{maxSalesDay.sales.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
              <Award className="text-yellow-400" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {reportType === 'sales' && (
          <div className="space-y-6">
            {/* Sales Chart (Bar Chart Visualization) */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <LineChart size={18} className="text-orange-400" />
                  Sales Trend - {period.charAt(0).toUpperCase() + period.slice(1)} View
                </h3>
                <span className="text-xs text-gray-500">Last {period === 'weekly' ? '7 days' : '4 weeks'}</span>
              </div>
              <div className="flex items-end gap-3 h-64">
                {salesData.map((data, idx) => {
                  const maxSales = Math.max(...salesData.map(d => d.sales));
                  const height = (data.sales / maxSales) * 200;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="text-xs text-gray-400">{data.date}</div>
                      <div 
                        className="w-full bg-orange-500/30 rounded-t-lg relative group"
                        style={{ height: `${height}px`, minHeight: '20px' }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                          ₹{data.sales.toLocaleString()}
                        </div>
                        <div 
                          className="absolute bottom-0 w-full bg-orange-500 rounded-t-lg transition-all"
                          style={{ height: `${(data.sales / maxSales) * 100}%` }}
                        />
                      </div>
                      <div className="text-xs text-white font-medium">₹{Math.round(data.sales / 1000)}k</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hourly Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
                <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                  <Clock size={18} className="text-orange-400" />
                  Hourly Sales Distribution
                </h3>
                <div className="space-y-3">
                  {hourlySales.map((hour, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">{hour.hour}</span>
                        <span className="text-white">₹{hour.sales.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-orange-500 rounded-full h-2"
                          style={{ width: `${(hour.sales / 8900) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
                <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                  <Calendar size={18} className="text-orange-400" />
                  Key Metrics
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                    <div>
                      <p className="text-gray-400 text-sm">Busiest Day</p>
                      <p className="text-white font-bold">{maxSalesDay.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">Sales</p>
                      <p className="text-green-400 font-bold">₹{maxSalesDay.sales.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                    <div>
                      <p className="text-gray-400 text-sm">Highest Orders</p>
                      <p className="text-white font-bold">{maxSalesDay.orders} orders</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">Avg Order</p>
                      <p className="text-blue-400 font-bold">₹{maxSalesDay.averageOrderValue}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                    <div>
                      <p className="text-gray-400 text-sm">Projected Monthly</p>
                      <p className="text-white font-bold">₹{(totalSales * 4).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">vs Last Month</p>
                      <p className="text-green-400 font-bold">+15.2%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {reportType === 'items' && (
          <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
            <div className="p-5 border-b border-gray-700">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <ShoppingBag size={18} className="text-orange-400" />
                Top Selling Items
              </h3>
              <p className="text-sm text-gray-400 mt-1">Best performing menu items by quantity and revenue</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-700 border-b border-gray-600">
                  <tr>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">#</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">Item Name</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">Quantity Sold</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">Revenue</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">% of Total Sales</th>
                    <th className="text-left p-4 text-xs font-medium text-gray-300">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {topItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-700/50 transition">
                      <td className="p-4 text-sm text-gray-400 font-mono">#{idx + 1}</td>
                      <td className="p-4 text-sm text-white font-medium">{item.name}</td>
                      <td className="p-4 text-sm text-gray-300">{item.quantity}</td>
                      <td className="p-4 text-sm text-green-400 font-medium">₹{item.revenue.toLocaleString()}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-700 rounded-full h-2">
                            <div className="bg-orange-500 rounded-full h-2" style={{ width: `${item.percentage}%` }} />
                          </div>
                          <span className="text-xs text-gray-400">{item.percentage}%</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-xs text-green-400 flex items-center gap-1">
                          <ArrowUpRight size={12} /> +{Math.floor(Math.random() * 20) + 5}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {reportType === 'category' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <PieChart size={18} className="text-orange-400" />
                Sales by Category
              </h3>
              <div className="space-y-4">
                {categoryBreakdown.map((cat, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{cat.category}</span>
                      <span className="text-white">₹{cat.sales.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-red-500 rounded-full h-3"
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{cat.percentage}% of total sales</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
              <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-orange-400" />
                Performance Insights
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-700">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <TrendingUp size={16} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Strong Growth Category</p>
                      <p className="text-sm text-green-400">Biryani +35% vs last period</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-700">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                      <Award size={16} className="text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Best Selling Item</p>
                      <p className="text-sm text-yellow-400">Chicken Biryani - 245 units</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-700">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <Clock size={16} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Peak Hour</p>
                      <p className="text-sm text-blue-400">8:00 PM - 9:00 PM (₹8,900 sales)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}