import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useActivityMonitor } from './ActivityMonitor'
import BackendOperationModal from './BackendOperationModal'
import apiService from '../services/apiService'

const InteractiveActions = () => {
  const { addActivity, addNotification } = useActivityMonitor()
  const [loading, setLoading] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [currentOperation, setCurrentOperation] = useState(null)

  const handleAction = async (actionName, action, icon) => {
    console.log('Button clicked:', actionName) // Debug log
    setLoading(prev => ({ ...prev, [actionName]: true }))
    addNotification('loading', `Processing ${actionName}...`)

    try {
      const startTime = Date.now()
      const result = await action()
      const responseTime = Date.now() - startTime

      console.log('API Result:', result) // Debug log

      // Create detailed operation data for modal
      const operationData = {
        action: actionName,
        icon: icon,
        status: 'success',
        message: result.message || `${actionName} completed successfully!`,
        endpoint: result.endpoint || actionName.toLowerCase().replace(/\s+/g, '_'),
        request: result.request || { action: actionName },
        response: result.response || { success: true, data: result },
        responseTime: responseTime,
        timestamp: new Date().toLocaleTimeString(),
        requestId: `REQ_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        recordsAffected: result.recordsAffected || 1,
        steps: result.steps || [
          { name: 'Authentication', description: 'Verifying user session', duration: '50ms' },
          { name: 'Processing', description: 'Executing operation', duration: `${responseTime - 150}ms` },
          { name: 'Database Update', description: 'Saving changes', duration: '50ms' },
          { name: 'Cache Invalidation', description: 'Refreshing cache', duration: '20ms' }
        ],
        dbChanges: result.dbChanges || `INSERT INTO ${result.action || 'events'} VALUES (${JSON.stringify(result.response).slice(0, 100)}...)`
      }

      console.log('Operation Data:', operationData) // Debug log
      setCurrentOperation(operationData)
      setShowModal(true)
      console.log('Modal should be visible now') // Debug log

      addActivity(result.action || actionName, result)
      addNotification('success', result.message || `${actionName} completed!`)
    } catch (error) {
      console.error('Error:', error) // Debug log
      addNotification('error', `${actionName} failed: ${error.message}`)
      addActivity('error', { action: actionName, error: error.message })
    } finally {
      setLoading(prev => ({ ...prev, [actionName]: false }))
    }
  }

  const actions = [
    {
      name: 'User Signup',
      icon: '👤',
      color: 'from-neon-blue',
      action: () => apiService.user.signup({ email: `user${Date.now()}@connect.hub` }),
    },
    {
      name: 'User Login',
      icon: '🔐',
      color: 'from-neon-blue',
      action: () => apiService.user.login('demo@connect.hub'),
    },
    {
      name: 'Follow User',
      icon: '👥',
      color: 'from-neon-purple',
      action: () => apiService.social.follow('user_123'),
    },
    {
      name: 'Like Post',
      icon: '❤️',
      color: 'from-neon-pink',
      action: () => apiService.social.like('post_456'),
    },
    {
      name: 'Post Comment',
      icon: '💬',
      color: 'from-neon-purple',
      action: () => apiService.social.comment('post_456', 'Amazing content! 🔥'),
    },
    {
      name: 'Share Post',
      icon: '📤',
      color: 'from-neon-blue',
      action: () => apiService.social.share('post_456', 'Twitter'),
    },
    {
      name: 'Create Post',
      icon: '📝',
      color: 'from-neon-blue',
      action: () => apiService.content.createPost('Just launched my new project! 🚀'),
    },
    {
      name: 'Send Message',
      icon: '💌',
      color: 'from-neon-purple',
      action: () => apiService.messaging.sendMessage('user_789', 'Hey! How are you?'),
    },
    {
      name: 'Subscribe Plan',
      icon: '⭐',
      color: 'from-neon-pink',
      action: () => apiService.payments.subscribe('premium', 'credit_card'),
    },
    {
      name: 'Process Payment',
      icon: '💳',
      color: 'from-neon-blue',
      action: () => apiService.payments.processPayment(99.99, 'card_1234'),
    },
    {
      name: 'Search Content',
      icon: '🔍',
      color: 'from-neon-purple',
      action: () => apiService.discovery.search('ReactJS'),
    },
    {
      name: 'Upload Media',
      icon: '📸',
      color: 'from-neon-pink',
      action: () => apiService.content.uploadMedia({ name: 'vacation.jpg' }),
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1 },
  }

  return (
    <>
      <section className="py-20 md:py-28 px-4 md:px-8 relative">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.span
              className="inline-block text-neon-blue font-semibold text-sm mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              BEHIND THE SCENES
            </motion.span>

            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-4 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Interactive <span className="gradient-text">Backend Simulation</span>
            </motion.h2>

            <motion.p
              className="text-gray-400 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Click any action below to simulate real backend operations. A detailed modal will show all behind-the-scenes technical details!
            </motion.p>
          </div>

          {/* Action Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {actions.map((action, index) => (
              <motion.button
                key={index}
                variants={itemVariants}
                onClick={() =>
                  handleAction(action.name, action.action, action.icon)
                }
                disabled={loading[action.name]}
                className="relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Card */}
                <div className="glass-effect-strong rounded-xl p-4 md:p-5 h-full border border-gray-700/50 hover:border-white/20 transition-colors group-hover:shadow-xl">
                  {/* Icon */}
                  <motion.div
                    className="text-3xl md:text-4xl mb-3"
                    animate={loading[action.name] ? { rotate: 360 } : {}}
                    transition={
                      loading[action.name]
                        ? { duration: 1, repeat: Infinity, linear: true }
                        : {}
                    }
                    whileHover={!loading[action.name] ? { scale: 1.2, rotate: 10 } : {}}
                  >
                    {action.icon}
                  </motion.div>

                  {/* Text */}
                  <h3 className="font-semibold text-white text-xs md:text-sm text-left mb-2">
                    {action.name}
                  </h3>

                  {/* Status */}
                  <div className="text-xs text-gray-400">
                    {loading[action.name] ? (
                      <motion.span
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        Processing...
                      </motion.span>
                    ) : (
                      'Click to trigger'
                    )}
                  </div>

                  {/* Gradient Border */}
                  <motion.div
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${action.color} to-transparent opacity-0 group-hover:opacity-20 -z-10`}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Info Box */}
          <motion.div
            className="mt-12 glass-effect rounded-2xl p-6 md:p-8 border border-neon-blue/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex gap-4 items-start">
              <span className="text-3xl">ℹ️</span>
              <div>
                <h3 className="font-bold text-white mb-2">What's Happening?</h3>
                <p className="text-gray-300 space-y-1">
                  <div>
                    ✓ Each button simulates a real backend API call with realistic delays
                  </div>
                  <div>
                    ✓ A detailed modal appears showing all backend operation details
                  </div>
                  <div>
                    ✓ See API requests, responses, processing steps, and database changes
                  </div>
                  <div>
                    ✓ Check the <span className="text-neon-blue font-semibold">⚙️ button (bottom-right)</span> for the activity feed
                  </div>
                  <div>
                    ✓ Toast notifications confirm each operation in top-right corner
                  </div>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Backend Operation Modal */}
      <BackendOperationModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        operation={currentOperation} 
      />
    </>
  )
}

export default InteractiveActions
