import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HelpCircle, Home, Calculator, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass backdrop-blur-xl shadow-medium' : 'bg-transparent'
        }`}
        style={{ backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent' }}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo — links to axiTrust main website */}
            <a
              href="https://axitrust.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              title="Visit axiTrust.com"
            >
              <img src="/axT_logo_coloured_variant_transparent_bg.png" alt="axiTrust" className="w-auto" style={{ height: 100, maxWidth: 300, objectFit: 'contain', marginTop: -20, marginBottom: -20 }} />
            </a>

            <nav className="flex items-center gap-1 md:gap-3">
              <Link
                to="/"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  location.pathname === '/' ? 'text-primary bg-primary/10' : 'text-navy hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>

              <Link
                to="/help"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  location.pathname === '/help' ? 'text-primary bg-primary/10' : 'text-navy hover:text-primary hover:bg-primary/5'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Help</span>
              </Link>

              <a
                href="https://axitrust.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm text-navy/60 hover:text-primary hover:bg-primary/5 transition-all duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                axiTrust.com
              </a>

              {scrolled && location.pathname === '/' && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.2 }}>
                  <Button size="sm" onClick={scrollToCalculator} className="rounded-full px-4 bg-gold hover:bg-gold/90 text-navy font-semibold shadow-soft">
                    <Calculator className="w-3.5 h-3.5 mr-1.5" />
                    <span className="hidden sm:inline">Calculate Savings</span>
                    <span className="sm:hidden">Calculate</span>
                  </Button>
                </motion.div>
              )}
            </nav>
          </div>
        </div>
      </motion.header>
    </AnimatePresence>
  )
}
