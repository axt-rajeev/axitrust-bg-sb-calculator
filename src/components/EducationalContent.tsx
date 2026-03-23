import { motion } from 'framer-motion'
import { FileText, PiggyBank, ShieldCheck, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useAdminConfig } from '@/config/AdminConfigContext'

const stepIcons = [FileText, PiggyBank, ShieldCheck]
const stepColors = ['text-coral', 'text-periwinkle', 'text-mint']
const stepBgs = ['bg-coral/18', 'bg-periwinkle/18', 'bg-mint/18']
const stepBorderColors = ['border-t-2 border-t-coral/50', 'border-t-2 border-t-periwinkle/50', 'border-t-2 border-t-mint/50']

export function EducationalContent() {
  const { config } = useAdminConfig()
  const { education } = config
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-mint/18 via-mint/6 to-coral/15">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-mint/20 rounded-full text-sm font-medium mb-5 shadow-soft">
            <ShieldCheck className="w-4 h-4 text-mint" />
            <span className="text-navy">{education.sectionLabel}</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl text-navy mb-4">{education.heading}</h2>
          <p className="text-navy/60 text-lg md:text-xl max-w-3xl mx-auto">{education.subheading}</p>
        </motion.div>

        {/* 3-step explainer */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-coral/30 via-periwinkle/30 to-mint/30 z-0" />

          {education.steps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative z-10 bg-white rounded-2xl p-6 border border-white/80 shadow-soft hover:shadow-medium transition-all duration-300 text-center ${stepBorderColors[i]}`}
              >
                <div className={`w-12 h-12 rounded-2xl ${stepBgs[i]} flex items-center justify-center mx-auto mb-4 relative`}>
                  <Icon className={`w-6 h-6 ${stepColors[i]}`} />
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-navy text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2 leading-snug">{step.title}</h3>
                <p className="text-base text-navy/60 leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* FAQ accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-heading text-2xl text-navy text-center mb-8">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {education.faqs.map((faq, i) => {
              const faqColors = ['border-l-coral/50 bg-coral/8', 'border-l-periwinkle/50 bg-periwinkle/8', 'border-l-mint/50 bg-mint/8']
              return (
              <div
                key={i}
                className={`rounded-xl border border-navy/10 shadow-soft overflow-hidden border-l-4 ${faqColors[i % 3]}`}
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-navy/2 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-navy text-base md:text-lg pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-navy/40 shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <div className="h-px bg-navy/8 mb-4" />
                    <p className="text-navy/70 text-base leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            )})}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
