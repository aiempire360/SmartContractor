// src/pages/admin/Dashboard.tsx
import React, { useState, useEffect } from 'react';
import {
  Users,
  Wrench,
  CheckCircle,
  Clock,
  DollarSign,
  Star,
  TrendingUp,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DashboardMetrics } from '../../types';

const AdminDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalRequestsToday: 0,
    pendingRequests: 0,
    completedJobs: 0,
    totalUsers: 0,
    totalMechanics: 0,
    averageRating: 0,
    revenue: 0,
  });

  // Mock data - replace with API calls
  const requestsPerDay = [
    { date: 'Mon', requests: 12 },
    { date: 'Tue', requests: 19 },
    { date: 'Wed', requests: 15 },
    { date: 'Thu', requests: 25 },
    { date: 'Fri', requests: 22 },
    { date: 'Sat', requests: 18 },
    { date: 'Sun', requests: 14 },
  ];

  const categoryData = [
    { name: 'Plumbing', value: 35 },
    { name: 'Electrical', value: 25 },
    { name: 'Cleaning', value: 20 },
    { name: 'General', value: 15 },
    { name: 'Appliance', value: 5 },
  ];

  const mechanicPerformance = [
    { name: 'John Doe', jobs: 45, rating: 4.8 },
    { name: 'Jane Smith', jobs: 38, rating: 4.9 },
    { name: 'Bob Johnson', jobs: 32, rating: 4.6 },
    { name: 'Alice Brown', jobs: 28, rating: 4.7 },
    { name: 'Charlie Wilson', jobs: 22, rating: 4.5 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  useEffect(() => {
    // Fetch dashboard metrics
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    // Replace with actual API call
    setTimeout(() => {
      setMetrics({
        totalRequestsToday: 24,
        pendingRequests: 8,
        completedJobs: 142,
        totalUsers: 89,
        totalMechanics: 15,
        averageRating: 4.7,
        revenue: 12540,
      });
    }, 500);
  };

  const metricCards = [
    {
      title: 'Requests Today',
      value: metrics.totalRequestsToday,
      icon: TrendingUp,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Pending Requests',
      value: metrics.pendingRequests,
      icon: Clock,
      color: 'bg-amber-500',
      change: '-3%',
    },
    {
      title: 'Completed Jobs',
      value: metrics.completedJobs,
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+8%',
    },
    {
      title: 'Total Users',
      value: metrics.totalUsers,
      icon: Users,
      color: 'bg-purple-500',
      change: '+5%',
    },
    {
      title: 'Total Mechanics',
      value: metrics.totalMechanics,
      icon: Wrench,
      color: 'bg-orange-500',
    },
    {
      title: 'Average Rating',
      value: metrics.averageRating.toFixed(1),
      icon: Star,
      color: 'bg-yellow-500',
    },
    {
      title: 'Revenue',
      value: `$${metrics.revenue?.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-emerald-500',
      change: '+15%',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Here's what's happening with your service portal today.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">
                  {card.value}
                </p>
                {card.change && (
                  <p className="text-sm font-medium text-green-600 mt-1">
                    {card.change} from yesterday
                  </p>
                )}
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Requests per Day Line Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Requests Per Day
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={requestsPerDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ stroke: '#2563eb', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Category Breakdown
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mechanic Performance Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Top Mechanics Performance
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mechanicPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis yAxisId="left" stroke="#666" />
                <YAxis yAxisId="right" orientation="right" stroke="#666" />
                <Tooltip />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="jobs"
                  fill="#2563eb"
                  name="Jobs Completed"
                />
                <Bar
                  yAxisId="right"
                  dataKey="rating"
                  fill="#10b981"
                  name="Average Rating"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;