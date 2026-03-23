import { Mail, Phone, MapPin, ChevronDown, ExternalLink, Linkedin, Twitter, Send } from 'lucide-react'
import { useState } from 'react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Link } from 'react-router-dom'
import { useAdminConfig } from '@/config/AdminConfigContext'

export function Footer() {
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [contactEmail, setContactEmail] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const { config } = useAdminConfig()
  const { footer } = config

  const handleLetsTalk = (e: React.FormEvent) => {
    e.preventDefault()
    window.open(`mailto:${footer.contactEmail}?subject=Enquiry from BG vs SB Tool&body=Email: ${contactEmail}%0APhone: ${contactPhone}`, '_self')
    setContactEmail('')
    setContactPhone('')
  }

  return (
    <footer className="bg-[#0D1117] text-white/80">
      {/* Colored accent bar connecting to brand colors */}
      <div className="h-1 bg-gradient-to-r from-coral via-periwinkle to-mint" />

      {/* Main footer content — 3-column layout matching axiTrust.com */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

            {/* LEFT: Logo + Tagline + About */}
            <div>
              <a
                href="https://axitrust.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity mb-4"
              >
                <img src="/axT_logo_white_variant_transparent_bg.png" alt="axiTrust" className="w-auto" style={{ height: 120, maxWidth: 340, objectFit: 'contain', marginTop: -16, marginBottom: -16 }} />
              </a>
              <h3 className="text-xl font-heading text-white mb-1">{footer.tagline}</h3>
              <p className="text-white/50 text-sm font-semibold mb-4">{footer.taglineSubtitle}</p>
              <p className="text-white/40 text-xs leading-relaxed max-w-sm">{footer.companyDescription}</p>
            </div>

            {/* CENTER: Contact + Quick Links side by side */}
            <div className="grid grid-cols-2 gap-6">
              {/* Contact */}
              <div>
                <div className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-4">Contact</div>
                <ul className="space-y-3 text-sm text-white/50">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/30" />
                    <span className="text-xs leading-relaxed">{footer.addressLine1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/30" />
                    <span className="text-xs leading-relaxed">{footer.addressLine2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Phone className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/30" />
                    <a href={`tel:${footer.contactPhone}`} className="text-xs hover:text-white transition-colors">
                      {footer.contactPhone}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <div className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-4">Quick Links</div>
                <ul className="space-y-2.5 text-sm text-white/50">
                  {footer.quickLinks.map((link, i) => (
                    <li key={i}>
                      {link.external ? (
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-xs">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.url} className="hover:text-white transition-colors text-xs">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                  {/* Tool-specific links */}
                  <li><a href="/#calculator" className="hover:text-white transition-colors text-xs">BG vs SB Calculator</a></li>
                  <li><Link to="/help" className="hover:text-white transition-colors text-xs">Help & Glossary</Link></li>
                </ul>
              </div>
            </div>

            {/* RIGHT: Let's Talk form */}
            <div>
              <div className="text-xs font-semibold text-white/60 uppercase tracking-widest mb-4">Let's Talk</div>
              <p className="text-xs text-white/40 mb-4">Sign up to get the latest news on our products and solutions. Reach out to us for more information.</p>
              <form onSubmit={handleLetsTalk} className="space-y-3">
                <div>
                  <label className="text-[10px] text-white/30 uppercase tracking-wider">Email*</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={e => setContactEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full mt-1 px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/30 uppercase tracking-wider">Phone</label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={e => setContactPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full mt-1 px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gold hover:bg-gold/90 text-navy font-semibold text-sm rounded-lg transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-4 py-4 border-t border-white/8">
            {footer.socialLinkedin && (
              <a href={footer.socialLinkedin} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {footer.socialTwitter && (
              <a href={footer.socialTwitter} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            )}
          </div>

          {/* Collapsible detailed disclaimers */}
          <Collapsible open={showDisclaimer} onOpenChange={setShowDisclaimer}>
            <div className="pt-3">
              <CollapsibleTrigger asChild>
                <button className="flex items-center gap-1.5 text-xs text-white/20 hover:text-white/40 transition-colors mx-auto mb-3">
                  <ChevronDown className={`w-3 h-3 transition-transform ${showDisclaimer ? 'rotate-180' : ''}`} />
                  Full Legal Disclosures
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="text-xs text-white/25 space-y-2.5 max-w-4xl mx-auto bg-white/4 rounded-lg p-4 mb-4 leading-relaxed">
                  <p><strong className="text-white/40">Educational Purpose:</strong> This comparison tool provides indicative estimates based on publicly available market data (FY 2024–25). It is designed to educate contractors about surety bonds — not to solicit insurance products or provide regulated financial advice.</p>
                  <p><strong className="text-white/40">Not Financial Advice:</strong> Estimates do not constitute financial, legal, or professional advice. Consult qualified financial advisors, chartered accountants, or legal professionals before making decisions. axiTrust assumes no liability for decisions made based on this tool.</p>
                  <p><strong className="text-white/40">Regulatory:</strong> Surety bonds in India are regulated by IRDAI. Bank Guarantee norms are governed by RBI guidelines. Both regulatory frameworks are subject to change.</p>
                  <p><strong className="text-white/40">Data Privacy:</strong> Information entered is processed locally in your browser. If you submit a lead form, your data is handled in accordance with <a href="https://axitrust.com/privacy" className="text-white/40 hover:text-white underline" target="_blank" rel="noopener noreferrer">axiTrust's Privacy Policy</a>.</p>
                </div>
              </CollapsibleContent>
            </div>
          </Collapsible>

          {/* Bottom bar — matching axiTrust.com */}
          <div className="text-center text-xs text-white/30 pt-4 border-t border-white/8 pb-2">
            <p>axiTrust is a registered Surety and Consulting company that provides financial services and products advisory via its technology platform.</p>
            <p className="mt-2 text-white/20">&copy; {new Date().getFullYear()} by axiTrust. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
