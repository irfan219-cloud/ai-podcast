import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Globe,
  Leaf,
  Clock,
  Users,
  TrendingUp,
  Award,
  Zap,
  BookOpen,
  Languages,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'

const API = 'http://localhost:5000/api'

const ImpactDashboard = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(`${API}/analytics`)
      const data = await res.json()
      setAnalytics(data.analytics)
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading impact data...</p>
        </div>
      </div>
    )
  }

  const impactMetrics = [
    {
      icon: Globe,
      label: 'Languages Served',
      value: analytics?.languages?.totalLanguages || 0,
      suffix: '+',
      color: 'from-blue-500 to-cyan-500',
      description: 'Indian languages supported'
    },
    {
      icon: BookOpen,
      label: 'Papers Transformed',
      value: analytics?.overview?.totalProjects || 0,
      suffix: '',
      color: 'from-purple-500 to-pink-500',
      description: 'Research papers processed'
    },
    {
      icon: Leaf,
      label: 'Paper Sheets Saved',
      value: analytics?.impact?.papersSaved || 0,
      suffix: '',
      color: 'from-green-500 to-emerald-500',
      description: 'Physical paper sheets saved'
    },
    {
      icon: Zap,
      label: 'CO₂ Reduced',
      value: analytics?.impact?.co2SavedKg || 0,
      suffix: 'kg',
      color: 'from-yellow-500 to-orange-500',
      description: 'Carbon footprint reduction'
    },
    {
      icon: Clock,
      label: 'Learning Hours',
      value: analytics?.impact?.learningHours || 0,
      suffix: 'hrs',
      color: 'from-indigo-500 to-purple-500',
      description: 'Total engagement time'
    },
    {
      icon: Users,
      label: 'Users Reached',
      value: analytics?.impact?.usersReached || 0,
      suffix: '+',
      color: 'from-pink-500 to-rose-500',
      description: 'Estimated learners impacted'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-green-200 shadow-lg mb-6">
            <Leaf className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-900">Making Knowledge Accessible & Sustainable</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            Our Global Impact
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Democratizing education, reducing environmental impact, and empowering learners across India
          </p>
        </motion.div>

        {/* Impact Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${metric.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <metric.icon className="w-8 h-8 text-white" />
              </div>
              
              <div className="text-4xl font-black text-gray-900 mb-2">
                {metric.value.toLocaleString()}
                <span className="text-2xl ml-1">{metric.suffix}</span>
              </div>
              
              <div className="text-lg font-bold text-gray-900 mb-2">
                {metric.label}
              </div>
              
              <p className="text-sm text-gray-600">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Language Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Languages className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-black text-gray-900">Language Distribution</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {analytics?.languages?.topLanguages?.map((lang, index) => (
              <div
                key={lang.language}
                className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl border border-purple-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-gray-900 uppercase">{lang.language}</span>
                  <span className="text-2xl font-black text-purple-600">{lang.count}</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
                    style={{ width: `${(lang.count / analytics.overview.totalProjects) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Completion Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-black text-gray-900">Project Status</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Completed</span>
                </div>
                <span className="text-2xl font-black text-green-600">
                  {analytics?.overview?.completedProjects || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-gray-900">Processing</span>
                </div>
                <span className="text-2xl font-black text-blue-600">
                  {analytics?.overview?.processingProjects || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Failed</span>
                </div>
                <span className="text-2xl font-black text-red-600">
                  {analytics?.overview?.failedProjects || 0}
                </span>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Success Rate</span>
                  <span className="text-lg font-black text-purple-600">
                    {analytics?.overview?.completionRate || 0}%
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${analytics?.overview?.completionRate || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Difficulty Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              <h2 className="text-2xl font-black text-gray-900">Difficulty Levels</h2>
            </div>

            <div className="space-y-4">
              {[
                { level: 'Beginner', count: analytics?.difficulty?.beginner || 0, color: 'green' },
                { level: 'Intermediate', count: analytics?.difficulty?.intermediate || 0, color: 'blue' },
                { level: 'Expert', count: analytics?.difficulty?.expert || 0, color: 'purple' }
              ].map((item) => (
                <div key={item.level} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{item.level}</span>
                    <span className="text-lg font-black text-gray-900">{item.count}</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full transition-all duration-500`}
                      style={{ 
                        width: `${analytics?.overview?.totalProjects > 0 ? (item.count / analytics.overview.totalProjects) * 100 : 0}%` 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Environmental Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl shadow-2xl p-8 text-white"
        >
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="w-8 h-8" />
            <h2 className="text-3xl font-black">Environmental Impact</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="text-5xl font-black mb-2">
                {analytics?.impact?.papersSaved?.toLocaleString() || 0}
              </div>
              <div className="text-lg font-semibold opacity-90">Paper Sheets Saved</div>
              <p className="text-sm opacity-75 mt-2">Equivalent to saving trees</p>
            </div>

            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="text-5xl font-black mb-2">
                {analytics?.impact?.co2SavedKg?.toFixed(1) || 0}kg
              </div>
              <div className="text-lg font-semibold opacity-90">CO₂ Reduced</div>
              <p className="text-sm opacity-75 mt-2">Carbon footprint savings</p>
            </div>

            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <div className="text-5xl font-black mb-2">100%</div>
              <div className="text-lg font-semibold opacity-90">Digital First</div>
              <p className="text-sm opacity-75 mt-2">Zero physical waste</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
            <p className="text-center text-sm opacity-90">
              🌱 By going digital, we're not just making education accessible - we're making it sustainable. 
              Every project created saves paper, reduces carbon emissions, and contributes to a greener future.
            </p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl font-black text-gray-900 mb-4">
            Join Us in Making an Impact
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Every project you create helps democratize education and reduce environmental impact. 
            Together, we can make knowledge accessible to everyone.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/create"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Zap className="w-5 h-5" />
              Create Your First Project
            </a>
            
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <TrendingUp className="w-5 h-5" />
              View Your Projects
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ImpactDashboard
