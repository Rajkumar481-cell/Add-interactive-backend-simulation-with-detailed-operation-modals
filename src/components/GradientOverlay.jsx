import React from 'react'

const GradientOverlay = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: `radial-gradient(
          ellipse at center,
          transparent 0%,
          rgba(10, 14, 39, 0.3) 50%,
          rgba(0, 0, 0, 0.5) 100%
        )`,
      }}
    />
  )
}

export default GradientOverlay
