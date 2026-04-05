import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Activity types and their icons/colors
const ACTIVITY_TYPES = {
  signup: { icon: '👤', color: 'from-neon-blue', label: 'User Signup' },
  login: { icon: '🔐', color: 'from-neon-blue', label: 'User Login' },
  follow: { icon: '👥', color: 'from-neon-purple', label: 'Follow' },
  unfollow: { icon: '👋', color: 'from-neon-purple', label: 'Unfollow' },
  like: { icon: '❤️', color: 'from-neon-pink', label: 'Like' },
  comment: { icon: '💬', color: 'from-neon-purple', label: 'Comment' },
  share: { icon: '📤', color: 'from-neon-blue', label: 'Share' },
  post: { icon: '📝', color: 'from-neon-blue', label: 'Post Created' },
  message: { icon: '💌', color: 'from-neon-purple', label: 'Message Sent' },
  subscribe: { icon: '⭐', color: 'from-neon-pink', label: 'Subscription' },
  payment: { icon: '💳', color: 'from-neon-blue', label: 'Payment' },
  notify: { icon: '🔔', color: 'from-neon-blue', label: 'Notification' },
  search: { icon: '🔍', color: 'from-neon-purple', label: 'Search' },
  upload: { icon: '📤', color: 'from-neon-blue', label: 'Upload' },
}

export const ActivityMonitor = React.createContext()

export const useActivityMonitor = () => {
  const context = React.useContext(ActivityMonitor)
  if (!context) {
    throw new Error('useActivityMonitor must be used within ActivityProvider')
  }
  return context
}

export const ActivityProvider = ({ children }) => {
  const [activities, setActivities] = useState([])
  const [notifications, setNotifications] = useState([])

  const addActivity = useCallback((type, data = {}) => {
    const activity = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: new Date(),
      ...data,
    }
    setActivities(prev => [activity, ...prev].slice(0, 50))
    return activity
  }, [])

  const addNotification = useCallback((type, message, duration = 5000) => {
    const notificationId = Math.random().toString(36).substr(2, 9)
    setNotifications(prev => [
      {
        id: notificationId,
        type,
        message,
        timestamp: new Date(),
      },
      ...prev,
    ])

    if (duration > 0) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notificationId))
      }, duration)
    }

    return notificationId
  }, [])

  const clearActivities = useCallback(() => {
    setActivities([])
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  return (
    <ActivityMonitor.Provider value={{
      activities,
      notifications,
      addActivity,
      addNotification,
      clearActivities,
      clearNotifications,
    }}>
      {children}
    </ActivityMonitor.Provider>
  )
}

// ActivityFeed Component
export const ActivityFeed = ({ maxItems = 15 }) => {
  const { activities, clearActivities } = useActivityMonitor()
  const [isOpen, setIsOpen] = useState(false)

  const displayActivities = activities.slice(0, maxItems)

  return (
    <>
      {/* Activity Feed Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full glass-effect flex items-center justify-center text-white neon-glow hover:scale-110 transition-transform relative"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-2xl">⚙️</span>
        {activities.length > 0 && (
          <motion.span
            className="absolute -top-1 -right-1 bg-neon-pink text-white rounded-full w-6 h-6 text-xs flex items-center justify-center font-bold"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {Math.min(activities.length, 9)}
          </motion.span>
        )}
      </motion.button>

      {/* Activity Feed Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed bottom-24 right-8 w-96 max-h-96 glass-effect-strong rounded-2xl overflow-hidden z-50 shadow-2xl"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border-b border-gray-700/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚙️</span>
                  <h3 className="font-bold text-white">
                    Backend Activity
                  </h3>
                </div>
                <motion.button
                  className="text-gray-400 hover:text-white transition-colors"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ rotate: 90 }}
                >
                  ✕
                </motion.button>
              </div>

              {/* Activity List */}
              <div className="overflow-y-auto max-h-80 custom-scrollbar">
                {displayActivities.length === 0 ? (
                  <div className="p-8 text-center text-gray-400">
                    <span className="text-4xl mb-2 block">😴</span>
                    No activity yet. Start interacting!
                  </div>
                ) : (
                  <motion.div
                    className="divide-y divide-gray-700/50"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05,
                        },
                      },
                    }}
                    initial="hidden"
                    animate="visible"
                  >
                    {displayActivities.map((activity) => {
                      const typeInfo = ACTIVITY_TYPES[activity.type] || ACTIVITY_TYPES.notify
                      return (
                        <ActivityItem
                          key={activity.id}
                          activity={activity}
                          typeInfo={typeInfo}
                        />
                      )
                    })}
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              {displayActivities.length > 0 && (
                <div className="p-3 border-t border-gray-700/50 flex gap-2">
                  <motion.button
                    className="flex-1 px-3 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white text-xs font-semibold hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearActivities}
                  >
                    Clear All
                  </motion.button>
                  <motion.button
                    className="flex-1 px-3 py-2 rounded-lg glass-effect text-white text-xs font-semibold hover:bg-white/10 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(false)}
                  >
                    Close
                  </motion.button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

// Individual Activity Item
const ActivityItem = ({ activity, typeInfo }) => {
  const getActivityMessage = () => {
    switch (activity.type) {
      case 'signup':
        return `New signup: ${activity.email}`
      case 'login':
        return `User logged in: ${activity.email}`
      case 'follow':
        return `New follower! (+${activity.followers} followers)`
      case 'unfollow':
        return `User unfollowed (${activity.followers} followers)`
      case 'like':
        return `Post liked! (${activity.likes} likes)`
      case 'comment':
        return `New comment: "${activity.comment.substring(0, 30)}..."`
      case 'share':
        return `Post shared to ${activity.platform}`
      case 'post':
        return `New post created`
      case 'message':
        return `Message sent to user`
      case 'subscribe':
        return `Subscribed to ${activity.plan}`
      case 'payment':
        return `Payment processed: $${activity.amount}`
      case 'search':
        return `Search: "${activity.query}"`
      case 'upload':
        return `Media uploaded`
      default:
        return activity.message || 'Activity recorded'
    }
  }

  const timeAgo = (date) => {
    const now = new Date()
    const diff = now - new Date(date)
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)

    if (seconds < 60) return 'now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return new Date(date).toLocaleDateString()
  }

  return (
    <motion.div
      className="p-3 hover:bg-white/5 transition-colors cursor-pointer"
      variants={{
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 },
      }}
      whileHover={{ paddingLeft: 12 }}
    >
      <div className="flex gap-3">
        {/* Icon */}
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${typeInfo.color} to-transparent flex items-center justify-center flex-shrink-0 text-base`}>
          {typeInfo.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white">{typeInfo.label}</p>
          <p className="text-xs text-gray-400 truncate">{getActivityMessage()}</p>
          <p className="text-xs text-gray-500 mt-1">{timeAgo(activity.timestamp)}</p>
        </div>

        {/* Status Pulse */}
        <motion.div
          className="w-2 h-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex-shrink-0 mt-1"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  )
}

export default ActivityFeed
