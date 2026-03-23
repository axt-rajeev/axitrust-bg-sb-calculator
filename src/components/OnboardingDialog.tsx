import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'axitrust-onboarding-completed'

export function OnboardingDialog() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hasSeen = localStorage.getItem(STORAGE_KEY)
    if (!hasSeen) {
      const timer = setTimeout(() => setVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4"
        >
          <div className="max-w-4xl mx-auto glass border border-border/50 rounded-2xl shadow-strong px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
            <p className="text-sm text-foreground/80 flex-1 min-w-0">
              This calculator provides indicative estimates for educational purposes only. Not financial advice.{' '}
              <a href="#" className="text-primary underline underline-offset-2 hover:text-primary/80">Terms</a>
              {' | '}
              <a href="#" className="text-primary underline underline-offset-2 hover:text-primary/80">Privacy Policy</a>
            </p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                size="sm"
                onClick={dismiss}
                className="rounded-full px-6"
              >
                Got it
              </Button>
              <button
                onClick={dismiss}
                className="p-1.5 rounded-full hover:bg-muted transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
