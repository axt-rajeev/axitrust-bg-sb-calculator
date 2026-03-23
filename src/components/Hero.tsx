import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingDown, Clock, Wallet, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAdminConfig } from '@/config/AdminConfigContext'

export function Hero() {
  const { config } = useAdminConfig()
  const { hero } = config

  const scrollToCalculator = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToEducation = () => {
    document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })
  }

  const metricIcons = [TrendingDown, Clock, Wallet]
  const metricColors = ['text-mint', 'text-periwinkle', 'text-coral']
  const metricCardBgs = ['bg-mint/12', 'bg-periwinkle/12', 'bg-coral/12']
  const metricIconBgs = ['bg-mint/20', 'bg-periwinkle/20', 'bg-coral/20']
  const metrics = [
    { value: hero.metric1Value, label: hero.metric1Label },
    { value: hero.metric2Value, label: hero.metric2Label },
    { value: hero.metric3Value, label: hero.metric3Label },
  ]

  return (
    <section className="relative min-h-[90vh] pt-24 md:pt-28 flex items-center justify-center overflow-hidden bg-gradient-to-br from-coral/15 via-[#FFF8F6] to-periwinkle/15">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-br from-mint/25 via-periwinkle/20 to-coral/18 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 glass-strong border border-mint/30 rounded-full text-sm font-medium mb-8 shadow-soft"
          >
            <Shield className="w-4 h-4 text-mint" />
            <span className="text-navy">{hero.badgeText}</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl text-navy mb-6 leading-tight"
          >
            {hero.heading}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg md:text-xl text-navy/70 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {hero.subheading}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button
              size="lg"
              onClick={scrollToCalculator}
              className="bg-gold hover:bg-gold/90 text-navy font-semibold px-8 py-4 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 text-base gap-2"
            >
              {hero.cta1Label}
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToEducation}
              className="border-navy/20 text-navy hover:bg-navy/5 font-semibold px-8 py-4 rounded-xl text-base"
            >
              {hero.cta2Label}
            </Button>
          </motion.div>

          {/* Metric Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto"
          >
            {metrics.map((metric, i) => {
              const Icon = metricIcons[i]
              return (
                <div
                  key={i}
                  className={`glass-strong rounded-2xl p-5 border border-white/60 shadow-soft hover:shadow-medium transition-all duration-300 ${metricCardBgs[i]}`}
                >
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${metricIconBgs[i]} border border-white/40 mb-3 mx-auto`}>
                    <Icon className={`w-5 h-5 ${metricColors[i]}`} />
                  </div>
                  <div className={`text-2xl font-bold ${metricColors[i]} mb-1`}>{metric.value}</div>
                  <div className="text-xs text-navy/60 font-medium leading-tight">{metric.label}</div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
