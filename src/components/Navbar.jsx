import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Heart } from 'lucide-react'
import { navLinks } from '../data/content'
import { useTheme } from '../hooks/useTheme'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 glass shadow-glass' : 'py-5 bg-transparent'
      }`}
    >
      <nav className="flex items-center justify-between px-6 md:px-10">
        <button onClick={() => handleNav('home')} className="flex items-center gap-2 font-display text-lg md:text-xl font-bold text-ink-800 dark:text-lavender-50">
          <Heart size={20} className="text-blossom-500" fill="currentColor" />
          Yaazhini<span className="gradient-text">'s Journey</span>
        </button>

        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="px-3 py-1.5 text-sm font-semibold text-ink-600 dark:text-lavender-100 hover:text-blossom-500 dark:hover:text-blossom-300 transition-colors rounded-full hover:bg-white/40 dark:hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-10 w-10 rounded-full glass flex items-center justify-center text-lavender-600 dark:text-peach-200 hover:scale-105 transition-transform"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden h-10 w-10 rounded-full glass flex items-center justify-center text-ink-700 dark:text-lavender-100"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden mt-3 mx-4 rounded-2xl glass shadow-glass"
          >
            <div className="flex flex-col p-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className="text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-ink-700 dark:text-lavender-100 hover:bg-white/50 dark:hover:bg-white/10"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
