'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return

    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleHoverIn = (e: Event) => {
      const target = e.target as Element
      if (target.matches('a, button, [role="button"], input, textarea, select, label')) {
        setIsHovering(true)
      }
    }

    const handleHoverOut = () => setIsHovering(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', handleHoverIn)
    document.addEventListener('mouseout', handleHoverOut)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', handleHoverIn)
      document.removeEventListener('mouseout', handleHoverOut)
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[998] mix-blend-difference"
        animate={{
          x: position.x - (isHovering ? 20 : 6),
          y: position.y - (isHovering ? 20 : 6),
          width: isHovering ? 40 : 12,
          height: isHovering ? 40 : 12,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.5 }}
        style={{
          borderRadius: '50%',
          backgroundColor: '#c9a84c',
          boxShadow: isHovering ? '0 0 20px rgba(201,168,76,0.8)' : '0 0 6px rgba(201,168,76,0.4)',
        }}
      />
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  )
}
