import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen, Calculator, TrendingDown, Clock, DollarSign, Shield,
  FileText, HelpCircle, AlertTriangle, CheckCircle2, Info,
  Target, Building2, Percent, Wallet, ChevronDown, ChevronRight,
  ArrowRight, XCircle, Banknote, BarChart3, Layers, RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAdminConfig } from '@/config/AdminConfigContext'
import { Link } from 'react-router-dom'

// Glossary terms
const glossaryTerms = [
  {
    term: 'Bank Guarantee (BG)',
    category: 'Core',
    definition: 'A written commitment from a bank to pay a specified amount to a beneficiary (the project owner) if the applicant (contractor) fails to fulfil their contractual obligations. The contractor must keep cash or credit as margin with the bank.',
    relatedTerms: ['Margin Money', 'Commission', 'Cash Collateral'],
  },
  {
    term: 'Surety Bond',
    category: 'Core',
    definition: 'A three-party financial guarantee where an insurer (surety) promises to pay the beneficiary (obligee/project owner) if the principal (contractor) defaults. Unlike a BG, a surety bond does not require margin money to be deposited — you pay only a premium.',
    relatedTerms: ['Premium', 'Principal', 'Obligee', 'Surety'],
  },
  {
    term: 'Principal',
    category: 'Parties',
    definition: 'The contractor or business entity who is required to provide the financial guarantee. The principal applies for either a bank guarantee or surety bond and pays the associated costs.',
    relatedTerms: ['Obligee', 'Surety'],
  },
  {
    term: 'Obligee',
    category: 'Parties',
    definition: 'The beneficiary of the guarantee — typically a government department, PSU, or project owner who requires a financial guarantee before awarding a contract.',
    relatedTerms: ['Principal', 'Surety'],
  },
  {
    term: 'Surety',
    category: 'Parties',
    definition: 'The insurance company that issues the surety bond and guarantees the contractor\'s performance. In India, surety bonds are issued by IRDAI-licensed general insurers.',
    relatedTerms: ['Principal', 'Obligee', 'IRDAI'],
  },
  {
    term: 'Margin Money',
    category: 'BG Costs',
    definition: 'The cash deposit or FD that a bank requires the contractor to maintain as security against a bank guarantee. For secured BGs, margin can be 10–25% of the guarantee amount. For unsecured/cash-collateral BGs, it can be 100%.',
    relatedTerms: ['Cash Collateral', 'FD Return Rate', 'Opportunity Cost'],
  },
  {
    term: 'Commission',
    category: 'BG Costs',
    definition: 'The annual fee charged by the bank for issuing a bank guarantee, expressed as a percentage of the guarantee amount per annum. Typically ranges from 0.5% to 5% depending on credit profile and relationship.',
    relatedTerms: ['Bank Guarantee', 'Credit Rating'],
  },
  {
    term: 'Stamp Duty',
    category: 'BG Costs',
    definition: 'State-level duty charged on BG documents, calculated as a percentage of the guarantee amount (typically ~0.2%). Varies by state. Not applicable for surety bonds.',
    relatedTerms: ['Bank Guarantee', 'Processing Fee'],
  },
  {
    term: 'Opportunity Cost',
    category: 'BG Costs',
    definition: 'The foregone return on capital locked as margin money. If ₹50L is blocked as BG margin, that money cannot be used in your business. The opportunity cost is the return you could have earned (e.g., 8% p.a.) minus the FD interest you receive from the bank (e.g., 7% p.a.).',
    relatedTerms: ['Margin Money', 'FD Return Rate'],
  },
  {
    term: 'Premium',
    category: 'SB Costs',
    definition: 'The annual fee paid to the surety insurer for issuing a surety bond. Replaces BG commission and (partly) eliminates margin money. Premiums typically range from 1% for bid bonds to 5% for performance bonds, depending on credit profile.',
    relatedTerms: ['Surety Bond', 'Credit Rating'],
  },
  {
    term: 'Working Capital',
    category: 'Financial',
    definition: 'The difference between current assets and current liabilities — essentially the short-term liquid funds available for day-to-day operations. BG margin money ties up working capital; surety bonds free it.',
    relatedTerms: ['Margin Money', 'Opportunity Cost'],
  },
  {
    term: 'Bid Bond (EMD)',
    category: 'Bond Types',
    definition: 'A surety bond (or BG) submitted with a tender to guarantee that the bidding contractor will accept the contract if awarded. Equivalent to Earnest Money Deposit (EMD). Bid bonds usually have the lowest premium (1–4%) and often require no margin for high-rated contractors.',
    relatedTerms: ['Performance Bond', 'Surety Bond', 'EMD'],
  },
  {
    term: 'Performance Bond',
    category: 'Bond Types',
    definition: 'Guarantees that the contractor will complete the project as per contract terms. Typically 5–10% of contract value. Premiums range from 3.5–5% p.a. Some margin may be required.',
    relatedTerms: ['Bid Bond', 'Advance Payment Bond'],
  },
  {
    term: 'Advance Payment Bond',
    category: 'Bond Types',
    definition: 'Secures any advance payment made by the project owner to the contractor. Guarantees the advance will be repaid if the contractor fails to deliver. Premiums similar to performance bonds (3.5–5% p.a.).',
    relatedTerms: ['Performance Bond', 'Surety Bond'],
  },
  {
    term: 'Credit Rating',
    category: 'Creditworthiness',
    definition: 'An assessment of a borrower\'s creditworthiness by rating agencies (CRISIL, ICRA, CARE, etc.). Ranges from AAA (best) to D (default). In this tool, we simplify to 4 groups: Excellent (A+ equivalent), Good (BBB+), Average (BB+), and Not sure (Unrated).',
    relatedTerms: ['Risk Score', 'Commission', 'Premium'],
  },
  {
    term: 'Risk Score',
    category: 'Creditworthiness',
    definition: 'An internal score (0–1) used by this calculator to interpolate between the minimum and maximum rate ranges. A score of 0 = best credit (lowest rates). A score of 1 = worst credit (highest rates). Admins can adjust the risk score mapped to each credit rating group.',
    relatedTerms: ['Credit Rating', 'Commission', 'Premium'],
  },
  {
    term: 'IRDAI',
    category: 'Regulatory',
    definition: 'Insurance Regulatory and Development Authority of India. IRDAI issued guidelines in 2022 allowing licensed general insurers to issue surety bonds in India, making them legally valid for government tenders.',
    relatedTerms: ['Surety Bond', 'Obligee'],
  },
  {
    term: 'Available Credit (CC/OD)',
    category: 'BG Scenarios',
    definition: 'A BG funding scenario where the contractor\'s existing cash credit (CC) or overdraft (OD) limit with the bank is used as the basis for issuing the BG. Results in lower commission (0.5–2%) and lower margin (10–25%) compared to borrowing or cash collateral.',
    relatedTerms: ['External Borrowing', 'Cash Collateral'],
  },
  {
    term: 'External Borrowing',
    category: 'BG Scenarios',
    definition: 'A BG funding scenario where the contractor takes a separate loan to fund the BG margin requirement. Adds borrowing interest (11.5–30% p.a.) and loan processing fees on top of regular BG costs — making it the most expensive scenario.',
    relatedTerms: ['Available Credit', 'Cash Collateral'],
  },
  {
    term: 'Cash Collateral',
    category: 'BG Scenarios',
    definition: 'A BG funding scenario where the contractor deposits 100% of the guarantee amount in cash (FD) with the bank. No credit is used — the bank bears no credit risk. Results in higher unsecured commission (3–5%) but zero borrowing cost.',
    relatedTerms: ['Margin Money', 'Available Credit'],
  },
]

const categoryColors: Record<string, string> = {
  Core: 'bg-navy/10 text-navy',
  Parties: 'bg-periwinkle/15 text-periwinkle',
  'BG Costs': 'bg-coral/15 text-coral',
  'SB Costs': 'bg-mint/15 text-mint',
  Financial: 'bg-amber-100 text-amber-700',
  'Bond Types': 'bg-violet-100 text-violet-700',
  Creditworthiness: 'bg-blue-100 text-blue-700',
  Regulatory: 'bg-green-100 text-green-700',
  'BG Scenarios': 'bg-orange-100 text-orange-700',
}

// Card border + background tints per category for glossary cards
const categoryCardStyles: Record<string, string> = {
  Core: 'border-l-4 border-l-navy/60 bg-navy/6',
  Parties: 'border-l-4 border-l-periwinkle/70 bg-periwinkle/8',
  'BG Costs': 'border-l-4 border-l-coral/70 bg-coral/8',
  'SB Costs': 'border-l-4 border-l-mint/70 bg-mint/8',
  Financial: 'border-l-4 border-l-amber-400/70 bg-amber-50',
  'Bond Types': 'border-l-4 border-l-violet-400/70 bg-violet-50',
  Creditworthiness: 'border-l-4 border-l-blue-400/70 bg-blue-50',
  Regulatory: 'border-l-4 border-l-green-400/70 bg-green-50',
  'BG Scenarios': 'border-l-4 border-l-orange-400/70 bg-orange-50',
}

// Glossary term icons per category
const categoryIcons: Record<string, typeof Shield> = {
  Core: Shield,
  Parties: Building2,
  'BG Costs': Percent,
  'SB Costs': FileText,
  Financial: Wallet,
  'Bond Types': Layers,
  Creditworthiness: BarChart3,
  Regulatory: Shield,
  'BG Scenarios': RefreshCw,
}

const categoryIconColors: Record<string, string> = {
  Core: 'text-navy/60 bg-navy/10',
  Parties: 'text-periwinkle bg-periwinkle/10',
  'BG Costs': 'text-coral bg-coral/10',
  'SB Costs': 'text-mint bg-mint/10',
  Financial: 'text-amber-600 bg-amber-100',
  'Bond Types': 'text-violet-600 bg-violet-100',
  Creditworthiness: 'text-blue-600 bg-blue-100',
  Regulatory: 'text-green-600 bg-green-100',
  'BG Scenarios': 'text-orange-600 bg-orange-100',
}

export function HelpPage() {
  const { config } = useAdminConfig()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null)

  const categories = ['All', ...Array.from(new Set(glossaryTerms.map(t => t.category)))]
  const filteredTerms = glossaryTerms.filter(t => {
    const matchesSearch = t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.definition.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-coral/12 via-[#FFF8F6] to-periwinkle/12 pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-primary/20 rounded-full text-sm font-medium mb-6 shadow-soft">
            <HelpCircle className="w-4 h-4 text-mint" />
            <span className="text-navy">Help & Documentation</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl text-navy mb-4">
            {config.help.pageTitle.split('Comparison Tool').map((part, i, arr) => (
              i < arr.length - 1
                ? <span key={i}>{part}<span className="text-transparent bg-clip-text bg-gradient-to-r from-mint via-periwinkle to-coral">Comparison Tool</span></span>
                : <span key={i}>{part}</span>
            ))}
          </h1>
          <p className="text-navy/60 text-lg max-w-3xl mx-auto">{config.help.pageSubtitle}</p>
        </motion.div>

        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-2 h-auto p-2 bg-white/70 border border-primary/10 rounded-xl">
            {[
              { value: 'overview', icon: Info, label: 'Overview' },
              { value: 'how-to-use', icon: Target, label: 'How to Use' },
              { value: 'glossary', icon: BookOpen, label: 'Glossary' },
              { value: 'formulas', icon: Calculator, label: 'Formulas' },
            ].map(tab => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="gap-2 data-[state=active]:bg-navy data-[state=active]:text-white rounded-lg py-2.5"
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* ---- OVERVIEW ---- */}
          <TabsContent value="overview" className="space-y-6">
            <Card className="border-mint/30 bg-gradient-to-br from-mint/10 to-mint/3 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-navy">
                  <CheckCircle2 className="w-5 h-5 text-mint" />
                  What This Tool Does
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-navy/70">{config.help.overviewText}</p>
                <div className="grid md:grid-cols-3 gap-4 mt-4">
                  {[
                    { icon: TrendingDown, color: 'coral', title: 'Cost Savings', desc: 'Discover potential savings of 40–60% on guarantee costs by comparing BG vs surety bond for your specific profile.' },
                    { icon: Wallet, color: 'mint', title: 'Working Capital', desc: 'Understand how much capital is locked in BG margin and how much would be freed with a surety bond.' },
                    { icon: Clock, color: 'periwinkle', title: 'Speed Advantage', desc: 'Surety bonds are issued in 3–7 days vs 14–28 days for bank guarantees — critical for bid deadlines.' },
                  ].map((item, i) => (
                    <div key={i} className={`p-4 rounded-xl bg-${item.color}/8 border border-${item.color}/20`}>
                      <item.icon className={`w-5 h-5 text-${item.color} mb-2`} />
                      <div className="font-semibold text-navy text-sm mb-1">{item.title}</div>
                      <p className="text-xs text-navy/60 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-coral/30 bg-gradient-to-br from-coral/10 to-coral/3 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-navy">
                  <AlertTriangle className="w-5 h-5 text-coral" />
                  Important Disclaimers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-green-700 flex items-center gap-1.5 mb-3">
                      <CheckCircle2 className="w-4 h-4" /> Do This
                    </div>
                    {[
                      'Use this tool to understand the order of magnitude difference in costs between BG and surety bond',
                      'Try different scenarios — change your BG funding method (CC line / borrowing / cash) to see how it affects total cost',
                      'Use the "Fine-tune" section after results to adjust assumptions to match your actual bank rates',
                      'Download the PDF report and share it with your CA or financial advisor before making a decision',
                      'Check the Glossary tab if you\'re unsure what any term means',
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-navy/70">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div className="text-sm font-semibold text-red-600 flex items-center gap-1.5 mb-3">
                      <XCircle className="w-4 h-4" /> Don't Do This
                    </div>
                    {[
                      'Don\'t use this tool as a substitute for a formal quote from an insurer or bank',
                      'Don\'t treat the savings figure as guaranteed — actual costs depend on your specific profile',
                      'Don\'t ignore the margin money impact when comparing — it\'s often the biggest cost driver',
                      'Don\'t select "Not sure" for credit rating if you have actual financial statements — it defaults to the most expensive assumption',
                      'Don\'t make a final decision without consulting a qualified financial advisor or CA',
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-navy/70">
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-periwinkle/30 bg-gradient-to-br from-periwinkle/10 to-periwinkle/3 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-navy">
                  <Shield className="w-5 h-5 text-periwinkle" />
                  About the Assumptions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-navy/70">
                <p>All calculations use default assumptions based on publicly available market data for Indian MSME contractors (FY 2024–25). Key assumption sources:</p>
                <ul className="space-y-2 ml-4">
                  {[
                    'BG commission rates: RBI guidelines and major PSB rate cards (SBI, PNB, BOB)',
                    'SB premium rates: IRDAI-licensed surety insurer indicative rates (2023–24)',
                    'GST: 18% on financial services (as per CGST Act)',
                    'Opportunity cost: 8% p.a. (conservative MSME working capital return)',
                    'FD return rate: 7% p.a. (SBI 1-year FD rate)',
                    'Issuance timeline: Based on RBI operational guidelines for BGs and IRDAI fast-track norms for surety',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-mint shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- HOW TO USE ---- */}
          <TabsContent value="how-to-use" className="space-y-6">
            <Card className="border-mint/30 bg-gradient-to-br from-mint/10 to-mint/3 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-navy">
                  <Target className="w-5 h-5 text-mint" />
                  Step-by-Step Guide
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    {
                      step: 1,
                      title: 'Enter Your Guarantee Details',
                      color: 'coral',
                      items: [
                        { q: 'Guarantee Amount', a: 'Enter the face value of the BG required by the project owner. Use the quick preset buttons (₹10L, ₹1Cr, etc.) for common values, or type directly.' },
                        { q: 'Tenure', a: 'Drag the slider to set the duration of the guarantee in months. Most BGs run 12–36 months. Performance bonds often run for the full project duration.' },
                        { q: 'Live preview', a: 'As soon as you set amount and tenure, the tool shows you an estimated BG cost so you know what you\'re comparing against before you even proceed.' },
                      ]
                    },
                    {
                      step: 2,
                      title: 'Tell Us About Your Business',
                      color: 'periwinkle',
                      items: [
                        { q: 'Industry', a: 'Select your sector. This helps the tool apply industry-relevant assumptions. Construction and infrastructure contractors typically have different risk profiles than IT service providers.' },
                        { q: 'Credit Rating', a: 'Choose the group that best describes your company\'s creditworthiness. "Excellent" = top-rated (A+/AA equivalent). "Not sure" = use the most conservative assumption. Your credit rating has the biggest impact on both BG commission and SB premium.' },
                        { q: 'Banking Relationship', a: 'How long have you been with your bank? Longer relationships typically mean better rates. "10+ years" applies a 0.8x multiplier on commission rates.' },
                      ]
                    },
                    {
                      step: 3,
                      title: 'Select Bond Details',
                      color: 'mint',
                      items: [
                        { q: 'Bond Type', a: 'Choose the type of guarantee required. Bid Bond = EMD for tendering. Performance Bond = guarantees project completion. Advance Bond = secures advance payment. Each has different premium and margin assumptions.' },
                        { q: 'How you fund your BG margin', a: 'This is the most impactful field for BG cost. "I use my existing credit line" = cheapest BG option (10–25% margin). "I borrow the money" = most expensive (adds borrowing interest on top). "I deposit cash" = moderate (100% FD margin, no borrowing, higher commission).' },
                      ]
                    },
                    {
                      step: 4,
                      title: 'Read Your Results',
                      color: 'coral',
                      items: [
                        { q: 'Savings Headline', a: 'The big number shows your estimated cost savings or the BG advantage. Green = SB is cheaper. Amber = BG is cheaper for your specific scenario.' },
                        { q: 'Quick Comparison Table', a: 'Side-by-side costs for BG vs SB. Look at "What gets locked up" row — this is often bigger than the fee difference.' },
                        { q: 'Detailed Breakdown', a: 'Click "See detailed breakdown" to see every cost component with tooltips explaining the formula and assumption behind each line item.' },
                        { q: 'Fine-tune', a: 'Use the collapsible section below results to override specific assumptions (e.g., your actual borrowing rate) for a more accurate estimate.' },
                      ]
                    },
                  ].map(section => (
                    <div key={section.step} className={`border-l-4 border-${section.color}/50 pl-5`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`w-7 h-7 rounded-full bg-${section.color}/15 text-${section.color} font-bold text-sm flex items-center justify-center`}>{section.step}</span>
                        <h3 className="font-semibold text-navy">{section.title}</h3>
                      </div>
                      <div className="space-y-2">
                        {section.items.map((item, j) => (
                          <div key={j} className="text-sm">
                            <span className="font-medium text-navy">{item.q}: </span>
                            <span className="text-navy/60">{item.a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- GLOSSARY ---- */}
          <TabsContent value="glossary" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search terms and definitions..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2.5 text-sm border border-navy/15 rounded-xl bg-white text-navy placeholder-navy/30 focus:outline-none focus:ring-2 focus:ring-mint/30"
              />
              <div className="flex flex-wrap gap-1.5">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
                      selectedCategory === cat
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-navy/60 border-navy/15 hover:border-navy/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3">
              {filteredTerms.map(term => {
                const CatIcon = categoryIcons[term.category] || Shield
                return (
                  <div key={term.term} className={`rounded-xl border border-navy/8 shadow-soft overflow-hidden ${categoryCardStyles[term.category] || 'bg-white'}`}>
                    <button
                      className="w-full flex items-center justify-between p-4 text-left hover:brightness-95 transition-all"
                      onClick={() => setExpandedTerm(expandedTerm === term.term ? null : term.term)}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${categoryIconColors[term.category] || 'text-navy/50 bg-navy/10'}`}>
                          <CatIcon className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="font-semibold text-navy text-sm">{term.term}</span>
                          <p className="text-xs text-navy/50 mt-0.5 line-clamp-1 max-w-lg">{term.definition}</p>
                        </div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-navy/30 shrink-0 transition-transform ${expandedTerm === term.term ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedTerm === term.term && (
                      <div className="px-4 pb-4 border-t border-navy/8 pt-3 ml-11">
                        <p className="text-sm text-navy/70 leading-relaxed">{term.definition}</p>
                        {term.relatedTerms.length > 0 && (
                          <div className="mt-3 flex items-center gap-2 flex-wrap">
                            <span className="text-xs text-navy/40">Related:</span>
                            {term.relatedTerms.map(rt => (
                              <button
                                key={rt}
                                onClick={() => { setExpandedTerm(rt); setSearchTerm('') }}
                                className="text-xs text-mint hover:text-mint/70 underline underline-offset-2"
                              >
                                {rt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
              {filteredTerms.length === 0 && (
                <div className="text-center py-10 text-navy/40 text-sm">No terms match your search.</div>
              )}
            </div>
          </TabsContent>

          {/* ---- FORMULAS ---- */}
          <TabsContent value="formulas" className="space-y-6">
            <Card className="border-mint/30 bg-gradient-to-br from-mint/10 to-mint/3 shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-navy">
                  <Calculator className="w-5 h-5 text-mint" />
                  How Costs Are Calculated
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-sm text-navy/70">
                <p>All formulas below use the admin-configured rate ranges. The actual rate applied within each range is determined by the contractor's credit risk score (0 = best, 1 = worst).</p>
                <p className="font-mono text-xs bg-navy/5 rounded-lg p-3 text-navy/60">
                  Applied Rate = Min Rate + (Max Rate − Min Rate) × Risk Score
                </p>

                {[
                  {
                    title: 'Bank Guarantee — Scenario 1: Using Existing Credit Line',
                    color: 'coral',
                    formulas: [
                      { name: 'Commission', formula: 'Guarantee Amount × Commission Rate × (Tenure / 12)', notes: 'Rate range: Secured Commission Min–Max, adjusted by credit risk score and banking relationship multiplier.' },
                      { name: 'Margin Money', formula: 'Guarantee Amount × Margin %', notes: 'Margin % range: Secured Margin Min–Max (typically 10–25%).' },
                      { name: 'GST', formula: '(Commission + Processing Fee) × 18%', notes: 'GST on eligible fees only (not on margin money).' },
                      { name: 'Opportunity Cost', formula: '(Margin Money × Opportunity Cost Rate × Tenure/12) − (Margin Money × FD Rate × Tenure/12)', notes: 'Net cost of having capital blocked: foregone business return minus FD interest received.' },
                      { name: 'Total BG Cost', formula: 'Commission + Processing Fee + Stamp Duty + GST + Opportunity Cost', notes: '' },
                    ]
                  },
                  {
                    title: 'Bank Guarantee — Scenario 2: External Borrowing',
                    color: 'coral',
                    formulas: [
                      { name: 'Commission', formula: 'Guarantee Amount × Commission Rate × (Tenure / 12)', notes: 'Uses general commission range (not secured-specific).' },
                      { name: 'Borrowing Interest', formula: 'Margin Money × Borrow Rate × (Tenure / 12)', notes: 'Rate range: Borrowing Interest Min–Max (11.5–30% p.a.).' },
                      { name: 'Loan Processing Fee', formula: 'Margin Money × Processing Fee Rate %', notes: 'One-time fee charged by the lender.' },
                      { name: 'GST', formula: '(Commission + Bank Processing Fee) × 18% + Loan Processing Fee × 18%', notes: 'GST applies to both bank charges and loan processing fee.' },
                      { name: 'Opportunity Cost', formula: '0 (negligible — capital is borrowed, not locked)', notes: 'Since the margin is borrowed rather than taken from your own funds, the opportunity cost is considered negligible.' },
                      { name: 'Total BG Cost', formula: 'Commission + Processing Fee + Stamp Duty + GST + Borrowing Interest + Loan Processing Fee', notes: '' },
                    ]
                  },
                  {
                    title: 'Bank Guarantee — Scenario 3: Cash Collateral (100%)',
                    color: 'coral',
                    formulas: [
                      { name: 'Commission', formula: 'Guarantee Amount × Commission Rate × (Tenure / 12)', notes: 'Uses unsecured commission range (3–5% p.a.).' },
                      { name: 'Margin Money', formula: 'Guarantee Amount × 100%', notes: 'Full guarantee amount locked as FD.' },
                      { name: 'Opportunity Cost', formula: '(Margin Money × 8%) − (Margin Money × 7%) × Tenure/12', notes: 'Net of FD interest earned. If FD rate ≈ opportunity cost rate, this can be minimal.' },
                      { name: 'Total BG Cost', formula: 'Commission + Processing Fee + Stamp Duty + GST + Opportunity Cost', notes: '' },
                    ]
                  },
                  {
                    title: 'Surety Bond (All Scenarios)',
                    color: 'mint',
                    formulas: [
                      { name: 'Premium Rate', formula: 'Premium Min + (Premium Max − Premium Min) × Credit Risk Score', notes: 'Different min/max used per bond type: Bid (1–4%), Performance (3.5–5%), Advance (3.5–5%).' },
                      { name: 'Annual Premium', formula: 'Guarantee Amount × Premium Rate', notes: '' },
                      { name: 'Premium (pro-rated)', formula: 'Annual Premium × (Tenure / 12)', notes: '' },
                      { name: 'Margin Money', formula: 'Guarantee Amount × Margin Rate %', notes: 'For Bid bonds: often 0% for high-rated contractors. For Performance/Advance: 10–20%.' },
                      { name: 'Opportunity Cost', formula: '(Margin Money × 8% − Margin Money × 7%) × Tenure/12', notes: 'Same as BG but usually smaller due to lower margin amount.' },
                      { name: 'GST', formula: '(Premium + Processing Fee) × 18%', notes: 'No stamp duty on surety bonds.' },
                      { name: 'Total SB Cost', formula: 'Premium + Processing Fee + GST + Opportunity Cost', notes: 'No stamp duty. No borrowing interest (no margin loan needed).' },
                    ]
                  },
                  {
                    title: 'Comparison Metrics',
                    color: 'periwinkle',
                    formulas: [
                      { name: 'Savings', formula: 'BG Total Cost − SB Total Cost', notes: 'Positive = SB is cheaper. Negative = BG is cheaper.' },
                      { name: 'Savings %', formula: '(Savings / BG Total Cost) × 100%', notes: '' },
                      { name: 'Working Capital Freed', formula: 'BG Margin Amount', notes: 'The cash that would no longer need to be locked with the bank if a surety bond is used instead.' },
                      { name: 'Faster Issuance', formula: 'BG Issuance Time − SB Issuance Time (days)', notes: 'Drawn from admin-configured min/max day ranges for each product type.' },
                    ]
                  },
                ].map(section => (
                  <div key={section.title} className={`border border-${section.color}/20 rounded-xl overflow-hidden`}>
                    <div className={`px-4 py-3 bg-${section.color}/8 border-b border-${section.color}/15`}>
                      <h3 className={`font-semibold text-${section.color} text-sm`}>{section.title}</h3>
                    </div>
                    <div className="divide-y divide-navy/6">
                      {section.formulas.map((f, i) => (
                        <div key={i} className="p-4">
                          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                            <div className="sm:w-44 text-xs font-semibold text-navy/70 shrink-0">{f.name}</div>
                            <div className="flex-1">
                              <div className="font-mono text-xs bg-navy/5 rounded px-2.5 py-1.5 text-navy/80 mb-1.5">{f.formula}</div>
                              {f.notes && <div className="text-xs text-navy/50 leading-relaxed">{f.notes}</div>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Link to admin */}
            <div className="text-center p-6 bg-white/70 rounded-xl border border-navy/8 shadow-soft">
              <p className="text-sm text-navy/60 mb-3">All rate assumptions used in these formulas can be viewed and changed in the Admin Panel.</p>
              <Link to="/admin">
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-white text-sm font-medium rounded-xl hover:bg-navy/90 transition-colors">
                  <Settings2Icon className="w-4 h-4" />
                  Open Admin Panel
                </button>
              </Link>
            </div>
          </TabsContent>
        </Tabs>

        {/* Need More Help section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="border-periwinkle/30 bg-gradient-to-br from-periwinkle/10 via-mint/8 to-coral/8 shadow-soft">
            <CardContent className="p-8">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-5 h-5 text-mint" />
                <h3 className="font-heading text-xl text-navy">Need More Help?</h3>
              </div>
              <p className="text-navy/60 text-sm mb-6">If you have questions or need personalized assistance with your comparison:</p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white/80 border border-coral/15">
                  <div className="font-semibold text-navy text-sm mb-1">Contact Support</div>
                  <p className="text-xs text-navy/50 mb-2">Reach out to our team for personalized guidance</p>
                  <a href="mailto:support@axitrust.in" className="text-xs text-coral hover:text-coral/70 font-medium">support@axitrust.in</a>
                </div>
                <div className="p-4 rounded-xl bg-white/80 border border-periwinkle/15">
                  <div className="font-semibold text-navy text-sm mb-1">Schedule Consultation</div>
                  <p className="text-xs text-navy/50 mb-2">Book a free consultation with our experts</p>
                  <a href="tel:+911234567890" className="text-xs text-periwinkle hover:text-periwinkle/70 font-medium">+91 123 456 7890</a>
                </div>
                <div className="p-4 rounded-xl bg-white/80 border border-mint/15">
                  <div className="font-semibold text-navy text-sm mb-1">Download Resources</div>
                  <p className="text-xs text-navy/50 mb-2">Access guides and regulatory documents</p>
                  <Link to="/" className="text-xs text-mint hover:text-mint/70 font-medium">Try Calculator →</Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

// Inline icon to avoid import conflict
function Settings2Icon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}
