import { motion } from 'framer-motion'
import { useAdminConfig } from '@/config/AdminConfigContext'

// Fallback text badge for orgs where logo URL fails
function LogoBadge({ name }: { name: string }) {
  return (
    <span className="text-xs font-bold text-navy/50 px-3 py-1.5 border border-navy/10 rounded-lg bg-white/60 whitespace-nowrap">
      {name}
    </span>
  )
}

function LogoItem({ logo }: { logo: { name: string; url: string; width?: number } }) {
  if (!logo.url) return <LogoBadge name={logo.name} />
  return (
    <img
      src={logo.url}
      alt={logo.name}
      title={logo.name}
      style={{ width: logo.width ?? 80, height: 40, objectFit: 'contain' }}
      onError={(e) => {
        const target = e.currentTarget
        const parent = target.parentElement
        target.style.display = 'none'
        if (parent) {
          const span = document.createElement('span')
          span.className = 'text-xs font-bold text-navy/50 px-3 py-1.5 border border-navy/10 rounded-lg bg-white/60 whitespace-nowrap'
          span.textContent = logo.name
          parent.appendChild(span)
        }
      }}
    />
  )
}

export function LogoMarquee() {
  const { config } = useAdminConfig()
  const { trust } = config
  const logos = trust.logos

  return (
    <section className="py-12 bg-navy/[0.06] border-y border-navy/15 overflow-hidden">
      <div className="container mx-auto px-4 mb-6 text-center">
        <p className="text-sm font-semibold text-navy/40 uppercase tracking-widest">
          {trust.marqueeLabel}
        </p>
        <p className="text-xs text-navy/30 mt-1">{trust.marqueeSubLabel}</p>
      </div>

      {/* Scrolling marquee */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex gap-10 items-center shrink-0 pr-10"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              <LogoItem logo={logo} />
              <span className="text-[9px] text-navy/30 font-medium tracking-wide uppercase">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
