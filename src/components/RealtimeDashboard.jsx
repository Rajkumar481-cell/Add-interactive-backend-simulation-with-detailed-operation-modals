import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useActivityMonitor } from './ActivityMonitor'

const RealtimeDashboard = () => {
  const { activities } = useActivityMonitor()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalLikes: 0,
    totalFollows: 0,
    totalMessages: 0,
    totalRevenue: 0,
    engagementRate: 0,
  })

  // Update stats based on activities
  useEffect(() => {
    const newStats = {
      totalUsers: 0,
      totalPosts: 0,
      totalLikes: 0,
      totalFollows: 0,
      totalMessages: 0,
      totalRevenue: 0,
      engagementRate: 0,
    }

    activities.forEach(activity => {
      if (activity.type === 'signup' || activity.type === 'login') newStats.totalUsers++
      if (activity.type === 'post') newStats.totalPosts++
      if (activity.type === 'like') newStats.totalLikes += activity.likes || 1
      if (activity.type === 'follow') newStats.totalFollows++
      if (activity.type === 'message') newStats.totalMessages++
      if (activity.type === 'payment' && activity.success) newStats.totalRevenue += activity.amount || 0
      if (activity.type === 'subscribe') newStats.totalRevenue += 99.99
    })

    newStats.engagementRate = (
      (newStats.totalLikes + newStats.totalFollows + newStats.totalMessages) /
      Math.max(newStats.totalUsers, 1)
    ).toFixed(2)

    setStats(newStats)
  }, [activities])

  const dashboardItems = [
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: '👥',
      color: 'from-neon-blue',
      trend: '+12%',
    },
    {
      label: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      color: 'from-neon-purple',
      trend: '+8%',
    },
    {
      label: 'Total Likes',
      value: stats.totalLikes,
      icon: '❤️',
      color: 'from-neon-pink',
      trend: '+23%',
    },
    {
      label: 'Follows',
      value: stats.totalFollows,
      icon: '👥',
      color: 'from-neon-blue',
      trend: '+15%',
    },
    {
      label: 'Messages',
      value: stats.totalMessages,
      icon: '💬',
      color: 'from-neon-purple',
      trend: '+9%',
    },
    {
      label: 'Revenue',
      value: `$${stats.totalRevenue.toFixed(2)}`,
      icon: '💰',
      color: 'from-neon-pink',
      trend: '+34%',
    },
    {
      label: 'Engagement Rate',
      value: `${stats.engagementRate}x`,
      icon: '📊',
      color: 'from-neon-blue',
      trend: '+5%',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-20 md:py-28 px-4 md:px-8 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-effect px-4 py-2 rounded-full">
              <span className="text-neon-blue font-semibold text-sm">📊 REAL-TIME ANALYTICS</span>
            </div>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Live <span className="gradient-text">Platform Statistics</span>
          </motion.h2>

          <motion.p
            className="text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Watch these metrics update in real-time as you interact with the backend actions. All data is simulated to ensure realistic behavior.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {dashboardItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="glass-effect-strong rounded-xl p-5 md:p-6 border border-gray-700/50 group-hover:border-white/20 transition-all h-full">
                {/* Header with Icon */}
                <div className="flex items-start justify-between mb-3">
                  <motion.div
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br ${item.color} to-transparent flex items-center justify-center text-xl md:text-2xl`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {item.icon}
                  </motion.div>

                  <motion.span
                    className="text-xs md:text-sm font-bold text-green-400"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {item.trend}
                  </motion.span>
                </div>

                {/* Label */}
                <p className="text-gray-400 text-xs md:text-sm font-medium mb-2">
                  {item.label}
                </p>

                {/* Value with Counter Animation */}
                <motion.p
                  className="text-2xl md:text-3xl font-bold gradient-text"
                  key={item.value}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {item.value}
                </motion.p>

                {/* Empty State Animation */}
                {item.value === 0 && (
                  <motion.div
                    className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden"
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: [0.5, 0.3, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                )}

                {/* Hover Gradient Border */}
                <motion.div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-r ${item.color} to-transparent opacity-0 group-hover:opacity-20 -z-10 blur-xl`}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Activity Timeline */}
        <motion.div
          className="glass-effect rounded-2xl p-6 md:p-8 border border-gray-700/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bold text-white mb-6 text-lg">Recent Activity Timeline</h3>

          {activities.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <span className="text-3xl mb-2 block">🦗</span>
              No activity yet. Start clicking actions above!
            </div>
          ) : (
            <div className="space-y-3">
              {activities.slice(0, 5).map((activity, index) => (
                <motion.div
                  key={activity.id}
                  className="flex gap-4 items-center p-3 rounded-lg hover:bg-white/5 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.div
                    className="w-2 h-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex-shrink-0"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-semibold truncate">
                      {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(activity.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  <span className="text-sm text-neon-blue font-semibold">●</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Stats Footer */}
        <motion.div
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            {
              title: 'Total Events',
              value: activities.length,
              icon: '⚡',
            },
            {
              title: 'Data Generated',
              value: `${(activities.length * Math.random() * 100).toFixed(2)} KB`,
              icon: '💾',
            },
            {
              title: 'System Uptime',
              value: '99.9%',
              icon: '✓',
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-effect rounded-lg p-4 text-center border border-gray-700/50"
            >
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p className="text-gray-400 text-sm">{stat.title}</p>
              <p className="text-xl font-bold gradient-text">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default RealtimeDashboard
