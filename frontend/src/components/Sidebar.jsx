import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Share2, ShoppingBag, Image, Lightbulb, Zap, ChevronRight } from 'lucide-react'

const navItems = [
  { id: 'blog', label: 'Blog Writer', icon: FileText, gradient: 'var(--gradient-1)', dot: '#63b3ed' },
  { id: 'social', label: 'Social Media', icon: Share2, gradient: 'var(--gradient-2)', dot: '#f6ad55' },
  { id: 'product', label: 'Product Copy', icon: ShoppingBag, gradient: 'var(--gradient-3)', dot: '#68d391' },
  { id: 'image', label: 'Image Creator', icon: Image, gradient: 'linear-gradient(135deg,#fc8181,#b794f4)', dot: '#fc8181' },
  { id: 'ideas', label: 'Idea Generator', icon: Lightbulb, gradient: 'linear-gradient(135deg,#b794f4,#63b3ed)', dot: '#b794f4' },
]

const sidebarVariants = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0 },
}

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar">
      <motion.div
        className="sidebar-logo"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          className="sidebar-logo-icon"
          whileHover={{ scale: 1.06, rotate: [-2, 2, 0] }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <Zap size={18} color="#fff" fill="#fff" />
        </motion.div>
        <div>
          <div className="sidebar-logo-title">NexGen AI</div>
          <div className="sidebar-logo-sub">Content Studio</div>
        </div>
      </motion.div>

      <nav className="sidebar-nav">
        <div className="sidebar-nav-label">Tools</div>
        <motion.div variants={sidebarVariants} initial="hidden" animate="show">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <motion.button
                key={item.id}
                type="button"
                variants={itemVariants}
                onClick={() => onSelect(item.id)}
                className={`sidebar-link${isActive ? ' sidebar-link-active' : ''}`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span
                  className="sidebar-link-icon-wrap"
                  style={{
                    background: isActive ? item.gradient : 'var(--bg-card)',
                    boxShadow: isActive ? `0 0 16px ${item.dot}55` : 'none',
                  }}
                >
                  <Icon size={15} color={isActive ? '#fff' : 'var(--text-muted)'} />
                </span>
                <span className={`sidebar-link-text${isActive ? ' sidebar-link-text-active' : ''}`}>{item.label}</span>
                {isActive && (
                  <motion.span layoutId="nav-chevron" className="sidebar-chevron">
                    <ChevronRight size={14} color="var(--accent-cyan)" />
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </motion.div>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-card">
          <div className="sidebar-footer-label">Powered by</div>
          <div className="sidebar-footer-tags">
            {['GPT', 'DALL-E 3', 'FastAPI'].map((t) => (
              <span key={t} className="sidebar-tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
