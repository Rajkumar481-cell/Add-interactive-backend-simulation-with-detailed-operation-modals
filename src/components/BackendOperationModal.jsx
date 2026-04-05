import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BackendOperationModal = ({ isOpen, onClose, operation }) => {
  return (
    <AnimatePresence>
      {isOpen && operation && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] z-50 overflow-hidden"
          >
            <div className="glass-effect-ultra border border-white/10 rounded-2xl p-6 max-h-[80vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{operation.icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{operation.action}</h2>
                    <p className="text-sm text-neon-cyan">Backend Operation Details</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-xl"
                  title="Close"
                >
                  ✕
                </button>
              </div>

              {/* Status */}
              <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-neon-green/20 to-neon-cyan/20 border border-neon-green/30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="text-neon-green font-semibold">
                    {operation.status === 'success' ? '✓ Operation Successful' : operation.status === 'error' ? '✗ Operation Failed' : '⏳ Processing...'}
                  </span>
                </div>
                <p className="text-sm text-white/70">{operation.message}</p>
              </div>

              {/* Request Details */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-xl">📤</span> Request Sent
                </h3>
                <div className="bg-black/30 rounded-lg p-4 border border-white/10 font-mono text-sm">
                  <div className="text-neon-cyan mb-2">POST /api/{operation.endpoint}</div>
                  <div className="text-white/70">
                    <div className="text-gray-400">Request Body:</div>
                    <pre className="text-neon-cyan/80 overflow-x-auto mt-2">
                      {JSON.stringify(operation.request, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Response Details */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-xl">📥</span> Response Received
                </h3>
                <div className="bg-black/30 rounded-lg p-4 border border-white/10 font-mono text-sm">
                  <div className="text-neon-green mb-2">200 OK</div>
                  <div className="text-white/70">
                    <div className="text-gray-400">Response Data:</div>
                    <pre className="text-neon-green/80 overflow-x-auto mt-2">
                      {JSON.stringify(operation.response, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Processing Steps */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-xl">⚙️</span> Processing Steps
                </h3>
                <div className="space-y-2">
                  {operation.steps?.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div>
                        <div className="text-white font-medium">{step.name}</div>
                        <div className="text-sm text-white/60">{step.description}</div>
                        <div className="text-xs text-neon-cyan mt-1">⏱️ {step.duration}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-xs text-white/50 mb-1">API Response Time</div>
                  <div className="text-lg font-semibold text-neon-cyan">{operation.responseTime}ms</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-xs text-white/50 mb-1">Timestamp</div>
                  <div className="text-sm text-white">{operation.timestamp}</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-xs text-white/50 mb-1">Request ID</div>
                  <div className="text-xs text-neon-green font-mono truncate">{operation.requestId}</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="text-xs text-white/50 mb-1">Database Records</div>
                  <div className="text-lg font-semibold text-neon-pink">{operation.recordsAffected}</div>
                </div>
              </div>

              {/* Database Changes */}
              {operation.dbChanges && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="text-xl">🗄️</span> Database Changes
                  </h3>
                  <div className="bg-black/30 rounded-lg p-4 border border-white/10 font-mono text-sm">
                    <pre className="text-neon-yellow/80 overflow-x-auto">
                      {operation.dbChanges}
                    </pre>
                  </div>
                </div>
              )}

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-neon-cyan/50 transition-all"
              >
                Close Details
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default BackendOperationModal
