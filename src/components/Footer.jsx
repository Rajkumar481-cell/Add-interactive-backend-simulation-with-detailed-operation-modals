import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  const footerLinks = {
    Product: ['Features', 'Security', 'Pricing', 'Testimonials'],
    Company: ['About', 'Blog', 'Careers', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Cookies', 'License'],
    Social: ['Twitter', 'Instagram', 'Facebook', 'LinkedIn'],
  }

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
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.footer
      className="relative border-t border-gray-700/50 py-16 md:py-20 px-4 md:px-8 glass-effect mt-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Top Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 pb-12 border-b border-gray-700/50"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={itemVariants}>
              <h4 className="font-bold text-white mb-4 text-sm md:text-base">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, idx) => (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 5 }}
                  >
                    <a
                      href="#"
                      className="text-gray-400 hover:text-neon-blue transition-colors duration-300 text-xs md:text-sm"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Logo & Copyright */}
          <motion.div
            className="flex items-center gap-2"
            variants={itemVariants}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-sm">
              C
            </div>
            <span className="text-gray-400 text-sm">
              © 2026 ConnectHub. All rights reserved.
            </span>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="flex gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {['Twitter', 'Instagram', 'LinkedIn', 'Discord'].map((social, idx) => (
              <motion.a
                key={idx}
                href="#"
                className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-neon-blue hover:to-neon-purple transition-all duration-300"
                variants={itemVariants}
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                {social[0]}
              </motion.a>
            ))}
          </motion.div>

          {/* Newsletter */}
          <motion.form
            className="flex gap-2 w-full md:w-auto"
            variants={itemVariants}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Subscribe"
              className="px-4 py-2 rounded-lg glass-effect text-white placeholder-gray-500 text-sm flex-1 md:flex-initial outline-none focus:ring-2 ring-neon-blue"
            />
            <motion.button
              className="px-6 py-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg text-white font-semibold text-sm hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Go
            </motion.button>
          </motion.form>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
