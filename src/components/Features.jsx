import React from 'react'
import { motion } from 'framer-motion'

const Features = ({ isRevealed, onClose }) => {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Experience instant loading and seamless interactions with our optimized platform.',
      color: 'from-neon-blue',
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your data is encrypted with military-grade security. Your privacy matters.',
      color: 'from-neon-purple',
    },
    {
      icon: '🎨',
      title: 'Customizable',
      description: 'Create your unique profile with unlimited customization options and themes.',
      color: 'from-neon-pink',
    },
    {
      icon: '🌍',
      title: 'Global Community',
      description: 'Connect with people worldwide and build meaningful relationships instantly.',
      color: 'from-neon-blue',
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Perfectly optimized for all devices. Work, share, and connect on the go.',
      color: 'from-neon-purple',
    },
    {
      icon: '🚀',
      title: 'AI Powered',
      description: 'Smart recommendations and intelligent features that evolve with your preferences.',
      color: 'from-neon-pink',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section
      className="relative py-20 md:py-32 px-4 md:px-8"
      animate={{
        scale: isRevealed ? 1.05 : 1,
        y: isRevealed ? -40 : 0,
      }}
      transition={{
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{
        zIndex: 20,
      }}
    >
      {/* Glass Morphism Background */}
      <motion.div
        className={`absolute inset-0 rounded-3xl ${isRevealed ? 'glass-effect-ultra' : 'glass-effect'}`}
        animate={{
          backdropFilter: isRevealed ? 'blur(60px)' : 'blur(10px)',
        }}
        transition={{ duration: 0.6 }}
        style={{
          margin: '20px',
        }}
      />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span
            className="inline-block text-neon-blue font-semibold text-sm md:text-base mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            FEATURES
          </motion.span>

          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Powerful Tools for Social Success
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Everything you need to connect, share, and grow your online presence.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                rotateX: 5,
                rotateY: 5,
              }}
              className="card-3d"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="relative group p-6 md:p-8 rounded-2xl glass-effect-strong border border-gray-700/50 overflow-hidden h-full">
                {/* Gradient Background on Hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} to-transparent opacity-0 group-hover:opacity-10`}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="text-5xl md:text-6xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring' }}
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  {/* Hover Link */}
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 text-neon-blue font-semibold group/link"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <motion.span
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>

                {/* Border Glow */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl pointer-events-none ${feature.color} to-transparent opacity-0 group-hover:opacity-30 blur-xl`}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Close Button - Only show when revealed */}
      {isRevealed && (
        <motion.button
          className="absolute top-4 right-4 w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white z-30 hover:scale-110 transition-transform"
          onClick={onClose}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          ✕
        </motion.button>
      )}
    </motion.section>
  )
}

export default Features
