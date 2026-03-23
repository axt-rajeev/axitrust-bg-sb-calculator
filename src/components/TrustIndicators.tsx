import { motion } from 'framer-motion'
import { Building2, Users, TrendingUp, Award } from 'lucide-react'
import { useAdminConfig } from '@/config/AdminConfigContext'

const iconMap = [Building2, Users, TrendingUp, Award]

export function TrustIndicators() {
  const { config } = useAdminConfig()
  const { trust } = config

  const colorMap = {
    coral: {
      bg: 'from-coral/20 to-coral/12',
      border: 'border-coral/40',
      icon: 'bg-coral/22',
      text: 'text-coral',
    },
    periwinkle: {
      bg: 'from-periwinkle/20 to-periwinkle/12',
      border: 'border-periwinkle/40',
      icon: 'bg-periwinkle/22',
      text: 'text-periwinkle',
    },
    mint: {
      bg: 'from-mint/20 to-mint/12',
      border: 'border-mint/40',
      icon: 'bg-mint/22',
      text: 'text-mint',
    },
  }

  return (
    <section className="py-16 bg-gradient-to-br from-coral/18 via-coral/8 to-periwinkle/18">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-semibold text-navy/40 uppercase tracking-widest mb-10"
        >
          {trust.sectionLabel}
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trust.stats.map((stat, i) => {
            const Icon = iconMap[i]
            const colors = colorMap[stat.color]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border} flex flex-col items-start gap-3`}
              >
                <div className={`p-2.5 rounded-xl ${colors.icon}`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div>
                  <div className={`text-2xl font-bold ${colors.text} mb-1`}>{stat.value}</div>
                  <div className="text-sm text-navy/70 leading-snug">{stat.label}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
