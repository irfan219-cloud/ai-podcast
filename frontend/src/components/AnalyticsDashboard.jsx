import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Clock, Globe, Activity, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AnalyticsDashboard = ({ projects }) => {
  const { theme } = useTheme();

  // Generate analytics data from projects
  const generateAnalytics = () => {
    const totalProjects = projects?.length || 0;
    const completedProjects = projects?.filter(p => p.status === 'completed').length || 0;
    const totalLanguages = projects?.reduce((acc, p) => acc + (p.languages?.length || 0), 0) || 0;
    
    // Engagement data (mock for now - can be real with tracking)
    const engagementData = [
      { month: 'Jan', views: 400, listeners: 240 },
      { month: 'Feb', views: 300, listeners: 139 },
      { month: 'Mar', views: 200, listeners: 980 },
      { month: 'Apr', views: 278, listeners: 390 },
      { month: 'May', views: 189, listeners: 480 },
      { month: 'Jun', views: 239, listeners: 380 },
    ];

    // Language distribution
    const languageData = [
      { name: 'Tamil', value: 30, color: '#8b5cf6' },
      { name: 'Hindi', value: 25, color: '#ec4899' },
      { name: 'English', value: 20, color: '#06b6d4' },
      { name: 'Telugu', value: 15, color: '#f59e0b' },
      { name: 'Others', value: 10, color: '#10b981' },
    ];

    // Watch time data
    const watchTimeData = [
      { day: 'Mon', hours: 5.2 },
      { day: 'Tue', hours: 4.8 },
      { day: 'Wed', hours: 6.1 },
      { day: 'Thu', hours: 5.5 },
      { day: 'Fri', hours: 7.2 },
      { day: 'Sat', hours: 8.5 },
      { day: 'Sun', hours: 6.8 },
    ];

    return {
      totalProjects,
      completedProjects,
      totalLanguages,
      engagementData,
      languageData,
      watchTimeData
    };
  };

  const analytics = generateAnalytics();

  const stats = [
    { 
      label: 'Total Projects', 
      value: analytics.totalProjects, 
      change: '+12%',
      icon: Activity,
      gradient: theme.primary
    },
    { 
      label: 'Total Views', 
      value: '272.5K', 
      change: '+18%',
      icon: Eye,
      gradient: theme.secondary
    },
    { 
      label: 'Watch Time', 
      value: '5.2 Hours', 
      change: '+8%',
      icon: Clock,
      gradient: 'from-green-500 to-emerald-500'
    },
    { 
      label: 'Languages', 
      value: analytics.totalLanguages, 
      change: '+5%',
      icon: Globe,
      gradient: 'from-orange-500 to-red-500'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl p-6 ${theme.cardHover} transition-all`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl p-6`}
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            User Engagement
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.engagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="views" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="listeners" stroke="#ec4899" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Language Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl p-6`}
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Language Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.languageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {analytics.languageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Watch Time Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className={`${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl p-6 lg:col-span-2`}
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Watch Time (Hours)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analytics.watchTimeData}>
              <defs>
                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorHours)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
