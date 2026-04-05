import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ['Features', 'Community', 'Pricing', 'Blog']

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 glass-effect px-4 md:px-8 py-4 md:py-6"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        backgroundImage: 'linear-gradient(135deg, rgba(10, 14, 39, 0.6), rgba(26, 31, 58, 0.6))',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-lg shadow-lg">
            C
          </div>
          <span className="gradient-text font-bold text-xl hidden sm:inline">ConnectHub</span>
        </motion.div>

        {/* Desktop Menu */}
        <motion.div
          className="hidden md:flex items-center gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="text-gray-300 hover:text-neon-blue transition-colors duration-300 relative group"
              variants={itemVariants}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          className="hidden md:inline-block px-6 py-2.5 bg-gradient-to-r from-neon-blue to-neon-purple text-white rounded-lg font-semibold hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
          }}
        >
          <span className="relative z-10">Sign In</span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink"
            initial={{ translateX: '100%' }}
            whileHover={{ translateX: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-6 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple"
              animate={{
                rotate: isMenuOpen ? (i === 0 ? 45 : i === 1 ? -45 : 0) : 0,
                y: isMenuOpen ? (i === 0 ? 8 : i === 1 ? -8 : 0) : 0,
                opacity: isMenuOpen && i === 2 ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="md:hidden mt-4 pb-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase()}`}
              className="block py-2 text-gray-300 hover:text-neon-blue transition-colors"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
