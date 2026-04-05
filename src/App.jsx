import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HiddenSection from './components/HiddenSection'
import Footer from './components/Footer'
import BackgroundParticles from './components/BackgroundParticles'
import GradientOverlay from './components/GradientOverlay'
import { ActivityProvider, ActivityFeed } from './components/ActivityMonitor'
import NotificationToast from './components/NotificationToast'
import InteractiveActions from './components/InteractiveActions'
import RealtimeDashboard from './components/RealtimeDashboard'

function AppContent() {
  const [isRevealedActive, setIsRevealedActive] = useState(false)
  const [activeTrigger, setActiveTrigger] = useState(null)

  const handleReveal = (trigger) => {
    setActiveTrigger(trigger)
    setIsRevealedActive(true)
  }

  const handleClose = () => {
    setIsRevealedActive(false)
    setTimeout(() => setActiveTrigger(null), 300)
  }

  return (
    <div className="w-full min-h-screen bg-dark-bg overflow-hidden perspective-container">
      {/* Background Elements */}
      <BackgroundParticles />
      <GradientOverlay />

      {/* Navbar */}
      <Navbar />

      {/* Main Content Container with Layering */}
      <div className="relative z-10">
        {/* Hero Section */}
        <Hero onButtonClick={handleReveal} />

        {/* Interactive Actions Section */}
        <InteractiveActions />

        {/* Real-time Dashboard */}
        <RealtimeDashboard />

        {/* Features Section - Acts as Main Interactive Layer */}
        <div className="relative z-20">
          <Features 
            isRevealed={isRevealedActive}
            onClose={handleClose}
          />
        </div>
      </div>

      {/* Hidden Dynamic Section - Revealed Behind Features */}
      <AnimatePresence>
        {isRevealedActive && (
          <>
            {/* Blur Overlay */}
            <motion.div
              className="blur-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={handleClose}
              style={{ zIndex: 15 }}
            />

            {/* Hidden Section - Behind Features */}
            <div 
              className="relative z-15 pointer-events-none"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            >
              <HiddenSection 
                trigger={activeTrigger}
                onClose={handleClose}
              />
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Activity Feed Monitor */}
      <ActivityFeed />

      {/* Notification Toast */}
      <NotificationToast />

      {/* Footer */}
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ActivityProvider>
      <AppContent />
    </ActivityProvider>
  )
}

export default App
