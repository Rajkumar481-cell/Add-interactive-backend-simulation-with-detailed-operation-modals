import React from 'react'
import { motion } from 'framer-motion'

const HiddenSection = ({ trigger, onClose }) => {
  const sectionContent = {
    getStarted: {
      title: 'Start Your Journey',
      subtitle: 'Join millions of creators and connectors',
      description: 'Begin your adventure with ConnectHub. Set up your profile in seconds and start building your network today.',
      features: ['Instant Setup', 'Custom Profile', 'Smart Connections', 'Verified Badge'],
      color: 'from-neon-blue',
      icon: '🚀',
    },
    explore: {
      title: 'Explore Possibilities',
      subtitle: 'Discover communities and content',
      description: 'Browse through endless communities, trending content, and influencer profiles. Find your tribe and engage with your passions.',
      features: ['Trending Content', 'Live Events', 'Creator Channels', 'Discovery Feed'],
      color: 'from-neon-purple',
      icon: '🔍',
    },
    learnMore: {
      title: 'Learn & Grow',
      subtitle: 'Master social media strategies',
      description: 'Access exclusive tutorials, masterclasses, and guides to maximize your presence and grow your influence exponentially.',
      features: ['Video Tutorials', 'Expert Mentorship', 'Case Studies', 'Analytics Tools'],
      color: 'from-neon-pink',
      icon: '📚',
    },
  }

  const content = sectionContent[trigger] || sectionContent.getStarted

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
    },
  }

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: 'auto' }}
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            x: [0, 100, -100, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            x: [100, -100, 100, 0],
            y: [50, -50, 50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Main Content Card - 3D Animated */}
      <motion.div
        className="relative max-w-4xl w-full"
        initial={{ opacity: 0, scale: 0.8, rotateX: 60, y: 100 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotateX: 0,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.8,
          rotateX: 60,
          y: 100,
        }}
        transition={{
          duration: 0.8,
          ease: [0.23, 1, 0.32, 1],
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.div
          className="glass-effect-ultra rounded-3xl p-8 md:p-12 border border-white/10 backdrop-blur-xl relative overflow-hidden perspective-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Animated Border Light */}
          <motion.div
            className={`absolute inset-0 rounded-3xl pointer-events-none bg-gradient-to-r ${content.color} to-transparent opacity-20 blur-xl`}
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-10">
            {/* Left Column */}
            <motion.div
              className="flex flex-col justify-between"
              variants={itemVariants}
            >
              {/* Icon */}
              <motion.div
                className="text-7xl md:text-8xl mb-6"
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {content.icon}
              </motion.div>

              {/* Title & Subtitle */}
              <div>
                <motion.h2
                  className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight"
                  variants={itemVariants}
                >
                  <span className="gradient-text">{content.title}</span>
                </motion.h2>

                <motion.p
                  className="text-xl text-gray-300 mb-6"
                  variants={itemVariants}
                >
                  {content.subtitle}
                </motion.p>

                <motion.p
                  className="text-gray-400 text-base leading-relaxed"
                  variants={itemVariants}
                >
                  {content.description}
                </motion.p>
              </div>

              {/* CTA Button */}
              <motion.button
                className="mt-8 px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl font-bold text-white hover:shadow-2xl transition-all duration-300 inline-block w-fit neon-glow group"
                whileHover={{
                  scale: 1.1,
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                variants={itemVariants}
              >
                <span className="flex items-center gap-2">
                  Get Started Now
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Right Column - Features List with 3D Effects */}
            <motion.div
              className="grid grid-cols-2 gap-4 h-fit"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {content.features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    rotateY: 10,
                    z: 100,
                  }}
                  className="glass-effect rounded-xl p-4 md:p-6 text-center group card-3d"
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${content.color} to-transparent mx-auto mb-3 flex items-center justify-center`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    ✓
                  </motion.div>
                  <h4 className="font-semibold text-white text-sm md:text-base">
                    {feature}
                  </h4>
                  <motion.div
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${content.color} to-transparent opacity-0 group-hover:opacity-20 blur-lg -z-10`}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Close Button */}
          <motion.button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-effect flex items-center justify-center text-white z-20 hover:scale-110 transition-transform"
            onClick={onClose}
            whileHover={{ scale: 1.2, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-xl">✕</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Click outside to close */}
      <motion.div
        className="fixed inset-0 z-0"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
    </motion.div>
  )
}

export default HiddenSection
