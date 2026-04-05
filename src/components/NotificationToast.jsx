import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useActivityMonitor } from './ActivityMonitor'

const NotificationIcon = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
  loading: '⟳',
}

const NotificationColor = {
  success: 'from-green-500 to-green-600',
  error: 'from-red-500 to-red-600',
  warning: 'from-yellow-500 to-yellow-600',
  info: 'from-neon-blue to-neon-purple',
  loading: 'from-neon-blue to-neon-purple',
}

export const NotificationToast = () => {
  const { notifications } = useActivityMonitor()

  return (
    <div className="fixed top-24 right-8 z-50 space-y-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: 'spring', damping: 15 }}
            className={`glass-effect-strong rounded-lg overflow-hidden bg-gradient-to-r ${
              NotificationColor[notification.type] || NotificationColor.info
            } opacity-20 border border-white/10 pointer-events-auto`}
          >
            <div className="px-4 py-3 flex items-center gap-3">
              <motion.span
                className="text-xl"
                animate={
                  notification.type === 'loading'
                    ? { rotate: 360 }
                    : { scale: [1, 1.2, 1] }
                }
                transition={
                  notification.type === 'loading'
                    ? { duration: 1, repeat: Infinity, linear: true }
                    : { duration: 0.5 }
                }
              >
                {NotificationIcon[notification.type]}
              </motion.span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">
                  {notification.message}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <motion.div
              className="h-0.5 bg-white/30"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 5, ease: 'linear' }}
              style={{ originX: 0 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default NotificationToast
