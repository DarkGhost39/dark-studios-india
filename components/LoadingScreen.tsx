'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hasSeenLoading = sessionStorage.getItem('ds_loading_shown')
    if (!hasSeenLoading) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        sessionStorage.setItem('ds_loading_shown', 'true')
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0a0a0a]"
          aria-hidden="true"
        >
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-syne text-3xl sm:text-4xl font-bold text-white tracking-widest uppercase"
            >
              Dark Studios
              <span className="text-[#c9a84c]"> India</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
              className="mt-4 h-[2px] w-full origin-left"
              style={{
                background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)',
                boxShadow: '0 0 12px rgba(201,168,76,0.6)',
              }}
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="mt-4 text-[#888888] text-sm font-inter tracking-[0.3em] uppercase"
            >
              Building Digital Empires
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
