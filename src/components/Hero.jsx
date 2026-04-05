import React from 'react'
import { motion } from 'framer-motion'
import { useActivityMonitor } from './ActivityMonitor'
import apiService from '../services/apiService'

const Hero = ({ onButtonClick }) => {
  const { addActivity, addNotification } = useActivityMonitor()
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  const floatingVariants = {
    animate: {
      y: [0, -30, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const CTA_BUTTONS = [
    { label: 'Get Started', trigger: 'getStarted', color: 'from-neon-blue to-neon-purple', action: () => apiService.user.signup({ email: `user${Date.now()}@connect.hub` }) },
    { label: 'Explore', trigger: 'explore', color: 'from-neon-purple to-neon-pink', action: () => apiService.discovery.getRecommendations() },
    { label: 'Learn More', trigger: 'learnMore', color: 'from-neon-pink to-neon-blue', action: () => apiService.analytics.getStats() },
  ]

  const handleCTAClick = async (btn) => {
    addNotification('loading', `Starting ${btn.label}...`)
    try {
      const result = await btn.action()
      addActivity(result.action || btn.trigger, result)
      addNotification('success', result.message || `${btn.label} initiated!`)
    } catch (error) {
      addNotification('error', `${btn.label} failed`)
    }
    onButtonClick(btn.trigger)
  }

  return (
    <motion.section
      className="relative min-h-screen flex items-center justify-center px-4 md:px-8 pt-20 md:pt-32 pb-20 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Animated Background Gradient Blobs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ y: [0, 50, -50, 0], x: [-50, 50, -50, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ y: [50, -50, 0, 50], x: [50, -50, 50, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          className="inline-block mb-6"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className="glass-effect px-6 py-2 rounded-full">
            <span className="text-neon-blue font-semibold text-sm">✨ Redefining Social Connection</span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-4xl md:text-7xl font-bold mb-6 leading-tight"
          variants={itemVariants}
        >
          <span className="gradient-text">Experience Next-Gen</span>
          <br />
          <span className="text-white">Social Connectivity</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Connect with millions, share your story, and discover endless possibilities in a 
          <span className="text-neon-blue font-semibold"> premium social experience</span> designed for the future.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-12"
          variants={itemVariants}
        >
          {CTA_BUTTONS.map((btn, index) => (
            <motion.button
              key={index}
              onClick={() => handleCTAClick(btn)}
              className={`px-8 md:px-10 py-3 md:py-4 rounded-lg font-semibold text-white text-base md:text-lg bg-gradient-to-r ${btn.color} relative overflow-hidden group border border-transparent hover:border-white transition-all duration-300 neon-glow`}
              whileHover={{
                scale: 1.08,
                y: -5,
                boxShadow: '0 20px 40px rgba(0, 212, 255, 0.4)',
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                {btn.label}
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white to-transparent opacity-0 group-hover:opacity-10"
                initial={{ translateX: '-100%' }}
                whileHover={{ translateX: '100%' }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-4 md:gap-8 mt-16 pt-12 border-t border-gray-700/50"
          variants={itemVariants}
        >
          {[
            { value: '50M+', label: 'Active Users' },
            { value: '180+', label: 'Countries' },
            { value: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
            >
              <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
              <p className="text-gray-400 text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating 3D Element */}
      <motion.div
        className="absolute bottom-10 right-10 w-20 h-20 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple opacity-30"
        variants={floatingVariants}
        animate="animate"
      />
    </motion.section>
  )
}

export default Hero
