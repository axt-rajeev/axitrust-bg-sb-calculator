import { useState } from 'react'
import { useAdminConfig } from '@/config/AdminConfigContext'
import type { AdminConfig, AssumptionParam, Logo, StatCard, FaqItem, EducationStep, CreditRatingGroup } from '@/config/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Slider } from '@/components/ui/slider'
import {
  LayoutDashboard, Type, BarChart3, BookOpen, Calculator, Settings2,
  FileText, HelpCircle, CheckCircle2, AlertCircle, Save, RotateCcw,
  Plus, Trash2, ChevronDown, ChevronUp, Eye, EyeOff, Palette,
  Shield, Users, Building2, ExternalLink
} from 'lucide-react'
import { Link } from 'react-router-dom'

// ---- Helper Components ----

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6 pb-4 border-b border-navy/10">
      <h2 className="text-xl font-bold text-navy">{title}</h2>
      <p className="text-sm text-navy/50 mt-1">{description}</p>
    </div>
  )
}

function FieldRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-3 py-4 border-b border-navy/6 last:border-0">
      <div className="sm:w-64 flex-shrink-0">
        <div className="text-sm font-medium text-navy">{label}</div>
        {description && <div className="text-xs text-navy/40 mt-0.5 leading-relaxed">{description}</div>}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

function AssumptionParamEditor({
  param,
  paramKey,
  onUpdate,
}: {
  param: AssumptionParam
  paramKey: string
  onUpdate: (key: string, updates: Partial<AssumptionParam>) => void
}) {
  return (
    <div className="py-3 border-b border-navy/6 last:border-0">
      <div className="flex flex-col sm:flex-row sm:items-start gap-3">
        <div className="sm:w-72 flex-shrink-0">
          <div className="text-xs font-semibold text-navy/80">{param.label}</div>
          <div className="text-xs text-navy/40 mt-0.5 leading-relaxed">{param.description}</div>
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-navy/5 rounded-lg px-3 py-1.5">
              <span className="text-sm font-bold text-navy">{param.value}</span>
              <span className="text-xs text-navy/40">{param.unit}</span>
            </div>
            <input
              type="range"
              min={param.min}
              max={param.max}
              step={param.step}
              value={param.value}
              onChange={e => onUpdate(paramKey, { value: parseFloat(e.target.value) })}
              className="flex-1 h-2 accent-[#2EC4B6] cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="flex items-center gap-1.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={param.userEditable}
                onChange={e => onUpdate(paramKey, { userEditable: e.target.checked })}
                className="accent-[#2EC4B6] w-3.5 h-3.5"
              />
              <span className="text-navy/60">User can edit</span>
            </label>
            {param.userEditable && (
              <>
                <div className="flex items-center gap-1.5 text-xs text-navy/50">
                  <span>User min:</span>
                  <input
                    type="number"
                    value={param.userMin ?? param.min}
                    onChange={e => onUpdate(paramKey, { userMin: parseFloat(e.target.value) })}
                    className="w-16 text-xs border border-navy/15 rounded px-1.5 py-0.5 bg-white text-navy"
                    step={param.step}
                  />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-navy/50">
                  <span>User max:</span>
                  <input
                    type="number"
                    value={param.userMax ?? param.max}
                    onChange={e => onUpdate(paramKey, { userMax: parseFloat(e.target.value) })}
                    className="w-16 text-xs border border-navy/15 rounded px-1.5 py-0.5 bg-white text-navy"
                    step={param.step}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ---- Main Admin Page ----

export function AdminPage() {
  const {
    config,
    updateHero,
    updateTrust,
    updateEducation,
    updateCalculator,
    updateResults,
    updateFooter,
    resetToDefaults,
    saveConfig,
    isDirty,
  } = useAdminConfig()

  const [activeTab, setActiveTab] = useState('hero')
  const [savedFlash, setSavedFlash] = useState(false)

  const handleSave = () => {
    saveConfig()
    setSavedFlash(true)
    setTimeout(() => setSavedFlash(false), 2000)
  }

  const updateAssumptionParam = (key: string, updates: Partial<AssumptionParam>) => {
    const current = config.calculator.params[key as keyof typeof config.calculator.params] as AssumptionParam
    updateCalculator({
      params: {
        ...config.calculator.params,
        [key]: { ...current, ...updates },
      },
    })
  }

  const updateBooleanParam = (key: keyof typeof config.calculator.booleans, value: boolean) => {
    updateCalculator({
      booleans: {
        ...config.calculator.booleans,
        [key]: { ...config.calculator.booleans[key], value },
      },
    })
  }

  const updateCreditRatingGroup = (idx: number, updates: Partial<CreditRatingGroup>) => {
    const groups = [...config.calculator.creditRatingGroups] as typeof config.calculator.creditRatingGroups
    groups[idx] = { ...groups[idx], ...updates }
    updateCalculator({ creditRatingGroups: groups })
  }

  const updateStat = (idx: number, updates: Partial<StatCard>) => {
    const stats = [...config.trust.stats] as typeof config.trust.stats
    stats[idx] = { ...stats[idx], ...updates }
    updateTrust({ stats })
  }

  const updateStep = (idx: number, updates: Partial<EducationStep>) => {
    const steps = [...config.education.steps] as typeof config.education.steps
    steps[idx] = { ...steps[idx], ...updates }
    updateEducation({ steps })
  }

  const updateFaq = (idx: number, updates: Partial<FaqItem>) => {
    const faqs = [...config.education.faqs]
    faqs[idx] = { ...faqs[idx], ...updates }
    updateEducation({ faqs })
  }

  const addFaq = () => {
    updateEducation({ faqs: [...config.education.faqs, { question: 'New question', answer: 'Answer goes here' }] })
  }

  const removeFaq = (idx: number) => {
    updateEducation({ faqs: config.education.faqs.filter((_, i) => i !== idx) })
  }

  const updateLogo = (idx: number, updates: Partial<Logo>) => {
    const logos = [...config.trust.logos]
    logos[idx] = { ...logos[idx], ...updates }
    updateTrust({ logos })
  }

  const addLogo = () => {
    updateTrust({ logos: [...config.trust.logos, { name: 'NEW ORG', url: '', width: 80 }] })
  }

  const removeLogo = (idx: number) => {
    updateTrust({ logos: config.trust.logos.filter((_, i) => i !== idx) })
  }

  const bgParamKeys = [
    'bgCommissionMin', 'bgCommissionMax', 'bgMarginMin', 'bgMarginMax',
    'bgProcessingFee', 'bgStampDutyRate', 'bgGstRate', 'bgOpportunityCostRate', 'bgFdReturnRate',
  ]
  const bgScenarioParamKeys = [
    'bgSecuredCommissionMin', 'bgSecuredCommissionMax', 'bgSecuredMarginMin', 'bgSecuredMarginMax',
    'bgUnsecuredCommissionMin', 'bgUnsecuredCommissionMax',
    'bgBorrowingInterestMin', 'bgBorrowingInterestMax',
    'bgBorrowingProcessingFeeRateMin', 'bgBorrowingProcessingFeeRateMax',
    'customBorrowRate', 'additionalSecuredMarginPercent', 'additionalCashMarginPercent',
  ]
  const sbParamKeys = [
    'sbBidPremiumMin', 'sbBidPremiumMax', 'sbBidMarginMin', 'sbBidMarginMax',
    'sbPerformancePremiumMin', 'sbPerformancePremiumMax', 'sbPerformanceMarginMin', 'sbPerformanceMarginMax',
    'sbAdvancePremiumMin', 'sbAdvancePremiumMax', 'sbAdvanceMarginMin', 'sbAdvanceMarginMax',
    'sbProcessingFee', 'sbGstRate', 'sbFdReturnRate',
  ]
  const timelineParamKeys = ['bgIssuanceMinDays', 'bgIssuanceMaxDays', 'sbIssuanceMinDays', 'sbIssuanceMaxDays']

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Top bar */}
      <div className="bg-navy text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src="/axT_logo_white_variant_transparent_bg.png" alt="axiTrust" className="w-auto" style={{ height: 60, maxWidth: 180, objectFit: 'contain', marginTop: -8, marginBottom: -8 }} />
              <div>
                <div className="text-sm font-bold text-white">Admin Panel</div>
                <div className="text-xs text-white/40">axiTrust BG vs SB Tool</div>
              </div>
            </div>
            {isDirty && (
              <Badge className="bg-amber-500 text-white text-xs px-2 py-0.5">
                <AlertCircle className="w-3 h-3 mr-1" /> Unsaved changes
              </Badge>
            )}
            {savedFlash && (
              <Badge className="bg-green-500 text-white text-xs px-2 py-0.5">
                <CheckCircle2 className="w-3 h-3 mr-1" /> Saved
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={resetToDefaults} className="text-white/60 hover:text-white hover:bg-white/10 text-xs gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" /> Reset defaults
            </Button>
            <Button size="sm" onClick={handleSave} className="bg-gold hover:bg-gold/90 text-navy font-semibold text-xs gap-1.5 px-4">
              <Save className="w-3.5 h-3.5" /> Save changes
            </Button>
            <Link to="/" target="_blank">
              <Button variant="outline" size="sm" className="border-white/20 text-white/70 hover:bg-white/10 text-xs gap-1.5">
                <ExternalLink className="w-3.5 h-3.5" /> Preview site
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          {/* Tab nav */}
          <TabsList className="flex flex-wrap gap-1 h-auto p-1.5 bg-white border border-navy/10 rounded-xl shadow-soft mb-8 w-full">
            {[
              { value: 'hero', icon: Type, label: 'Hero' },
              { value: 'trust', icon: BarChart3, label: 'Trust & Logos' },
              { value: 'education', icon: BookOpen, label: 'Education' },
              { value: 'calculator', icon: Calculator, label: 'Calculator' },
              { value: 'ratings', icon: Shield, label: 'Credit Ratings' },
              { value: 'usercontrols', icon: Settings2, label: 'User Controls' },
              { value: 'results', icon: FileText, label: 'Results & CTAs' },
              { value: 'footer', icon: Building2, label: 'About & Footer' },
            ].map(tab => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-1.5 text-xs px-3 py-2 data-[state=active]:bg-navy data-[state=active]:text-white rounded-lg"
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* ---- HERO TAB ---- */}
          <TabsContent value="hero">
            <Card className="shadow-soft border-navy/10 border-t-4 border-t-coral/60 bg-gradient-to-b from-coral/15 to-white">
              <CardContent className="p-6">
                <SectionHeader title="Hero Section" description="The first thing contractors see. Keep the headline a clear pain-point statement and the subheading a one-sentence value proposition." />
                <FieldRow label="Trust Badge" description="Small text shown in the pill above the headline. Include key org names.">
                  <Input value={config.hero.badgeText} onChange={e => updateHero({ badgeText: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Main Heading" description="Primary H1. Should be a pain-point or outcome statement — not a product name.">
                  <Input value={config.hero.heading} onChange={e => updateHero({ heading: e.target.value })} className="text-sm font-medium" />
                </FieldRow>
                <FieldRow label="Subheading" description="1–2 sentences expanding on the heading. Mention the core benefit (cost, speed, collateral).">
                  <Textarea value={config.hero.subheading} onChange={e => updateHero({ subheading: e.target.value })} rows={3} className="text-sm" />
                </FieldRow>

                <div className="mt-6 mb-4 text-sm font-semibold text-navy/60 uppercase tracking-wider">Metric Cards (3 shown below heading)</div>

                {[
                  { valueKey: 'metric1Value' as const, labelKey: 'metric1Label' as const, num: 1 },
                  { valueKey: 'metric2Value' as const, labelKey: 'metric2Label' as const, num: 2 },
                  { valueKey: 'metric3Value' as const, labelKey: 'metric3Label' as const, num: 3 },
                ].map(m => (
                  <FieldRow key={m.num} label={`Metric Card ${m.num}`} description="Short number/stat + brief label">
                    <div className="flex gap-2">
                      <Input
                        value={config.hero[m.valueKey]}
                        onChange={e => updateHero({ [m.valueKey]: e.target.value })}
                        placeholder="Value e.g. 40–60%"
                        className="text-sm font-bold w-32"
                      />
                      <Input
                        value={config.hero[m.labelKey]}
                        onChange={e => updateHero({ [m.labelKey]: e.target.value })}
                        placeholder="Label"
                        className="text-sm flex-1"
                      />
                    </div>
                  </FieldRow>
                ))}

                <div className="mt-6 mb-4 text-sm font-semibold text-navy/60 uppercase tracking-wider">Call-to-Action Buttons</div>
                <FieldRow label="Primary CTA" description="Main button — scrolls to calculator">
                  <Input value={config.hero.cta1Label} onChange={e => updateHero({ cta1Label: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Secondary CTA" description="Outline button — scrolls to education section">
                  <Input value={config.hero.cta2Label} onChange={e => updateHero({ cta2Label: e.target.value })} className="text-sm" />
                </FieldRow>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- TRUST & LOGOS TAB ---- */}
          <TabsContent value="trust">
            <div className="space-y-6">
              <Card className="shadow-soft border-navy/10 border-t-4 border-t-periwinkle/60 bg-gradient-to-b from-periwinkle/15 to-white">
                <CardContent className="p-6">
                  <SectionHeader title="Trust Statistics" description="4 stat cards shown below the hero. Use verified, specific numbers — contractors trust specificity." />
                  <FieldRow label="Section Label" description="Small uppercase label above the stats grid">
                    <Input value={config.trust.sectionLabel} onChange={e => updateTrust({ sectionLabel: e.target.value })} className="text-sm" />
                  </FieldRow>
                  {config.trust.stats.map((stat, i) => (
                    <FieldRow key={i} label={`Stat Card ${i + 1}`} description={`Color: ${stat.color}`}>
                      <div className="flex gap-2 flex-wrap">
                        <Input
                          value={stat.value}
                          onChange={e => updateStat(i, { value: e.target.value })}
                          placeholder="Value"
                          className="text-sm font-bold w-36"
                        />
                        <Input
                          value={stat.label}
                          onChange={e => updateStat(i, { label: e.target.value })}
                          placeholder="Label"
                          className="text-sm flex-1 min-w-40"
                        />
                        <select
                          value={stat.color}
                          onChange={e => updateStat(i, { color: e.target.value as StatCard['color'] })}
                          className="text-xs border border-navy/15 rounded-lg px-2 py-1.5 bg-white text-navy"
                        >
                          <option value="coral">Coral</option>
                          <option value="periwinkle">Periwinkle</option>
                          <option value="mint">Mint</option>
                        </select>
                      </div>
                    </FieldRow>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="Logo Marquee" description="Organisation logos shown in a scrolling strip. Use logos of orgs that accept surety bonds. Images must be publicly accessible URLs." />
                  <FieldRow label="Marquee Label" description="Text above the scrolling logos">
                    <Input value={config.trust.marqueeLabel} onChange={e => updateTrust({ marqueeLabel: e.target.value })} className="text-sm" />
                  </FieldRow>
                  <FieldRow label="Marquee Sub-label" description="Smaller text below the marquee label">
                    <Input value={config.trust.marqueeSubLabel} onChange={e => updateTrust({ marqueeSubLabel: e.target.value })} className="text-sm" />
                  </FieldRow>

                  <div className="mt-4 space-y-3">
                    {config.trust.logos.map((logo, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 bg-navy/3 rounded-lg border border-navy/8">
                        {logo.url && (
                          <img src={logo.url} alt={logo.name} style={{ width: 40, height: 25, objectFit: 'contain' }} className="flex-shrink-0 opacity-70" />
                        )}
                        <Input
                          value={logo.name}
                          onChange={e => updateLogo(i, { name: e.target.value })}
                          placeholder="Name"
                          className="text-xs w-24"
                        />
                        <Input
                          value={logo.url}
                          onChange={e => updateLogo(i, { url: e.target.value })}
                          placeholder="Image URL"
                          className="text-xs flex-1"
                        />
                        <input
                          type="number"
                          value={logo.width ?? 80}
                          onChange={e => updateLogo(i, { width: parseInt(e.target.value) })}
                          className="w-14 text-xs border border-navy/15 rounded px-1.5 py-1 bg-white text-navy text-center"
                          placeholder="px"
                          title="Width in pixels"
                        />
                        <Button variant="ghost" size="sm" onClick={() => removeLogo(i)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5">
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={addLogo} className="w-full border-dashed border-navy/20 text-navy/50 hover:text-navy hover:bg-navy/5 gap-1.5">
                      <Plus className="w-3.5 h-3.5" /> Add Logo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ---- EDUCATION TAB ---- */}
          <TabsContent value="education">
            <div className="space-y-6">
              <Card className="shadow-soft border-navy/10 border-t-4 border-t-mint/60 bg-gradient-to-b from-mint/15 to-white">
                <CardContent className="p-6">
                  <SectionHeader title="Education Section Header" description="Section title and intro copy." />
                  <FieldRow label="Section Label" description="Small pill badge above the heading">
                    <Input value={config.education.sectionLabel} onChange={e => updateEducation({ sectionLabel: e.target.value })} className="text-sm" />
                  </FieldRow>
                  <FieldRow label="Heading" description="Main H2 for this section">
                    <Input value={config.education.heading} onChange={e => updateEducation({ heading: e.target.value })} className="text-sm" />
                  </FieldRow>
                  <FieldRow label="Subheading" description="1–2 sentence intro">
                    <Textarea value={config.education.subheading} onChange={e => updateEducation({ subheading: e.target.value })} rows={2} className="text-sm" />
                  </FieldRow>
                </CardContent>
              </Card>

              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="3-Step Explainer" description="Three cards showing how surety bonds work. Step 1 = the problem, Step 2 = the mechanism, Step 3 = the outcome." />
                  {config.education.steps.map((step, i) => (
                    <FieldRow key={i} label={`Step ${i + 1}`}>
                      <div className="space-y-2">
                        <Input
                          value={step.title}
                          onChange={e => updateStep(i, { title: e.target.value })}
                          placeholder="Step title"
                          className="text-sm font-medium"
                        />
                        <Textarea
                          value={step.description}
                          onChange={e => updateStep(i, { description: e.target.value })}
                          rows={2}
                          placeholder="Step description"
                          className="text-sm"
                        />
                      </div>
                    </FieldRow>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="FAQ Accordion" description="Questions & answers shown below the 3-step explainer. Add, edit, or remove entries." />
                  <div className="space-y-4">
                    {config.education.faqs.map((faq, i) => (
                      <div key={i} className="p-4 bg-navy/3 rounded-xl border border-navy/8 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-navy/50 uppercase tracking-wide">FAQ #{i + 1}</span>
                          <Button variant="ghost" size="sm" onClick={() => removeFaq(i)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 h-auto">
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                        <Input
                          value={faq.question}
                          onChange={e => updateFaq(i, { question: e.target.value })}
                          placeholder="Question"
                          className="text-sm font-medium"
                        />
                        <Textarea
                          value={faq.answer}
                          onChange={e => updateFaq(i, { answer: e.target.value })}
                          rows={3}
                          placeholder="Answer"
                          className="text-sm"
                        />
                      </div>
                    ))}
                    <Button variant="outline" onClick={addFaq} className="w-full border-dashed border-navy/20 text-navy/50 hover:text-navy hover:bg-navy/5 gap-1.5">
                      <Plus className="w-3.5 h-3.5" /> Add FAQ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ---- CALCULATOR TAB ---- */}
          <TabsContent value="calculator">
            <div className="space-y-6">
              {/* Boolean toggles */}
              <Card className="shadow-soft border-navy/10 border-t-4 border-t-coral/60 bg-gradient-to-b from-coral/15 to-white">
                <CardContent className="p-6">
                  <SectionHeader title="Scenario Toggles" description="Advanced margin options that apply to edge-case borrower profiles. Keep OFF unless you specifically need them." />
                  {(Object.entries(config.calculator.booleans) as [keyof typeof config.calculator.booleans, typeof config.calculator.booleans[keyof typeof config.calculator.booleans]][]).map(([key, param]) => (
                    <FieldRow key={key} label={param.label} description={param.description}>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={param.value}
                          onCheckedChange={v => updateBooleanParam(key, v)}
                          className="data-[state=checked]:bg-mint"
                        />
                        <span className="text-xs text-navy/50">{param.value ? 'ON' : 'OFF'}</span>
                      </div>
                    </FieldRow>
                  ))}
                </CardContent>
              </Card>

              {/* BG core params */}
              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="Bank Guarantee — Core Parameters" description="General BG rates applied as fallbacks. For scenario-specific rates, see the section below." />
                  {bgParamKeys.map(key => (
                    <AssumptionParamEditor
                      key={key}
                      paramKey={key}
                      param={config.calculator.params[key as keyof typeof config.calculator.params] as AssumptionParam}
                      onUpdate={updateAssumptionParam}
                    />
                  ))}
                </CardContent>
              </Card>

              {/* BG scenario params */}
              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="Bank Guarantee — Scenario-Specific Parameters" description="These rates are used depending on how the contractor is funding their BG margin (credit line / external borrowing / cash collateral)." />
                  {bgScenarioParamKeys.map(key => (
                    <AssumptionParamEditor
                      key={key}
                      paramKey={key}
                      param={config.calculator.params[key as keyof typeof config.calculator.params] as AssumptionParam}
                      onUpdate={updateAssumptionParam}
                    />
                  ))}
                </CardContent>
              </Card>

              {/* SB params */}
              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="Surety Bond Parameters" description="Premium and margin assumptions for each bond type (Bid / Performance / Advance). Based on IRDAI-licensed insurer benchmarks." />
                  {sbParamKeys.map(key => (
                    <AssumptionParamEditor
                      key={key}
                      paramKey={key}
                      param={config.calculator.params[key as keyof typeof config.calculator.params] as AssumptionParam}
                      onUpdate={updateAssumptionParam}
                    />
                  ))}
                </CardContent>
              </Card>

              {/* Timeline params */}
              <Card className="shadow-soft border-navy/10">
                <CardContent className="p-6">
                  <SectionHeader title="Issuance Timeline" description="Days required to issue a BG vs surety bond. Shown in results as 'faster issuance' metric." />
                  {timelineParamKeys.map(key => (
                    <AssumptionParamEditor
                      key={key}
                      paramKey={key}
                      param={config.calculator.params[key as keyof typeof config.calculator.params] as AssumptionParam}
                      onUpdate={updateAssumptionParam}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ---- CREDIT RATINGS TAB ---- */}
          <TabsContent value="ratings">
            <Card className="shadow-soft border-navy/10 border-t-4 border-t-periwinkle/60 bg-gradient-to-b from-periwinkle/15 to-white">
              <CardContent className="p-6">
                <SectionHeader
                  title="Credit Rating Groups"
                  description="The calculator shows users 4 simplified rating groups instead of 17 CRISIL/ICRA grades. Each group maps to a specific underlying rating that drives the cost calculation. Changing the 'mapsToRating' changes what risk score the calculator uses."
                />

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-navy/10">
                        <th className="text-left py-3 text-xs font-semibold text-navy/50 uppercase tracking-wide">User Label</th>
                        <th className="text-left py-3 text-xs font-semibold text-navy/50 uppercase tracking-wide">Description</th>
                        <th className="text-left py-3 text-xs font-semibold text-navy/50 uppercase tracking-wide">Maps To Rating</th>
                        <th className="text-left py-3 text-xs font-semibold text-navy/50 uppercase tracking-wide">Risk Score (0=best, 1=worst)</th>
                        <th className="text-left py-3 text-xs font-semibold text-navy/50 uppercase tracking-wide">Tooltip Text</th>
                      </tr>
                    </thead>
                    <tbody>
                      {config.calculator.creditRatingGroups.map((group, i) => (
                        <tr key={i} className="border-b border-navy/6">
                          <td className="py-3 pr-3">
                            <Input
                              value={group.label}
                              onChange={e => updateCreditRatingGroup(i, { label: e.target.value })}
                              className="text-sm font-semibold w-28"
                            />
                          </td>
                          <td className="py-3 pr-3">
                            <Input
                              value={group.description}
                              onChange={e => updateCreditRatingGroup(i, { description: e.target.value })}
                              className="text-sm w-36"
                            />
                          </td>
                          <td className="py-3 pr-3">
                            <select
                              value={group.mapsToRating}
                              onChange={e => updateCreditRatingGroup(i, { mapsToRating: e.target.value })}
                              className="text-sm border border-navy/15 rounded-lg px-2 py-1.5 bg-white text-navy"
                            >
                              {['AAA','AA+','AA','AA-','A+','A','A-','BBB+','BBB','BBB-','BB+','BB','BB-','B+','B','B-','Unrated'].map(r => (
                                <option key={r} value={r}>{r}</option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 pr-3">
                            <div className="flex items-center gap-2">
                              <input
                                type="range"
                                min={0}
                                max={1}
                                step={0.05}
                                value={group.riskScore}
                                onChange={e => updateCreditRatingGroup(i, { riskScore: parseFloat(e.target.value) })}
                                className="w-24 h-2 accent-[#2EC4B6]"
                              />
                              <span className="text-xs font-mono bg-navy/5 px-1.5 py-0.5 rounded text-navy">{group.riskScore.toFixed(2)}</span>
                            </div>
                          </td>
                          <td className="py-3">
                            <Input
                              value={group.tooltip}
                              onChange={e => updateCreditRatingGroup(i, { tooltip: e.target.value })}
                              className="text-xs w-60"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 space-y-1">
                  <p className="font-semibold">How risk scores affect calculations:</p>
                  <p>A risk score of 0 = best credit (lowest BG commission, lowest SB premium). A score of 1 = worst credit (highest rates). The score is used to interpolate within the min/max rate ranges you set in the Calculator tab.</p>
                  <p className="mt-1">Example: If BG commission range is 0.5%–5% and the contractor selects "Good" (score 0.55), their commission is: 0.5% + (5%–0.5%) × 0.55 = 2.975%.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- USER CONTROLS TAB ---- */}
          <TabsContent value="usercontrols">
            <Card className="shadow-soft border-navy/10 border-t-4 border-t-mint/60 bg-gradient-to-b from-mint/15 to-white">
              <CardContent className="p-6">
                <SectionHeader
                  title="User Controls"
                  description="Control which calculator fields are shown to users and what they can customise. Hiding fields simplifies the experience for less sophisticated users."
                />
                {[
                  { key: 'showIndustryField' as const, label: 'Show Industry Field (Step 2)', description: 'If off, industry defaults to "construction". The field is hidden from users.' },
                  { key: 'showCreditRatingField' as const, label: 'Show Credit Rating Field (Step 2)', description: 'If off, uses "Good" (BBB+) as the default.' },
                  { key: 'showBankingRelationshipField' as const, label: 'Show Banking Relationship Field (Step 2)', description: 'If off, defaults to "average" relationship.' },
                  { key: 'showBondTypeField' as const, label: 'Show Bond Type Field (Step 3)', description: 'If off, defaults to "performance" bond type.' },
                  { key: 'showBgScenarioField' as const, label: 'Show BG Scenario Field (Step 3)', description: 'If off, defaults to "available-credit" scenario.' },
                  { key: 'showAdvancedAssumptions' as const, label: 'Show Advanced Assumptions (after results)', description: 'Shows the "Fine-tune your calculation" collapsible section after results.' },
                  { key: 'allowCustomBgRate' as const, label: 'Allow User to Enter Custom BG Rate', description: 'Adds an optional custom BG commission rate input for advanced users.' },
                  { key: 'allowCustomBorrowRate' as const, label: 'Allow User to Enter Custom Borrowing Rate', description: 'When borrowing scenario is selected, allows the user to override the borrowing interest rate.' },
                ].map(control => (
                  <FieldRow key={control.key} label={control.label} description={control.description}>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={config.calculator.userControls[control.key] as boolean}
                        onCheckedChange={v => updateCalculator({
                          userControls: { ...config.calculator.userControls, [control.key]: v }
                        })}
                        className="data-[state=checked]:bg-mint"
                      />
                      <span className="text-xs text-navy/50">
                        {(config.calculator.userControls[control.key] as boolean) ? 'Visible to users' : 'Hidden from users'}
                      </span>
                    </div>
                  </FieldRow>
                ))}

                <FieldRow label="Quick Amount Preset Buttons" description="Comma-separated values in ₹ (e.g. 1000000 = ₹10L). Shown as quick-select buttons in Step 1.">
                  <Input
                    value={config.calculator.userControls.quickAmountPresets.join(', ')}
                    onChange={e => {
                      const vals = e.target.value.split(',').map(v => parseInt(v.trim())).filter(v => !isNaN(v))
                      updateCalculator({ userControls: { ...config.calculator.userControls, quickAmountPresets: vals } })
                    }}
                    className="text-sm font-mono"
                    placeholder="1000000, 10000000, 50000000, 100000000"
                  />
                  <p className="text-xs text-navy/40 mt-1">
                    Current: {config.calculator.userControls.quickAmountPresets.map(v =>
                      v >= 10000000 ? `₹${v/10000000}Cr` : `₹${v/100000}L`
                    ).join(' · ')}
                  </p>
                </FieldRow>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- RESULTS & CTAs TAB ---- */}
          <TabsContent value="results">
            <Card className="shadow-soft border-navy/10 border-t-4 border-t-coral/60 bg-gradient-to-b from-coral/15 to-white">
              <CardContent className="p-6">
                <SectionHeader title="Results Dashboard" description="Text shown in the results panel after calculation. These labels appear on the savings headline and stat cards." />
                <FieldRow label="Savings Label" description='Appears before the big savings number. e.g. "You could save"'>
                  <Input value={config.results.savingsLabel} onChange={e => updateResults({ savingsLabel: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Working Capital Label" description='Label on the working capital freed stat card'>
                  <Input value={config.results.workingCapitalLabel} onChange={e => updateResults({ workingCapitalLabel: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Issuance Speed Label" description='Label on the faster issuance stat card'>
                  <Input value={config.results.issuanceLabel} onChange={e => updateResults({ issuanceLabel: e.target.value })} className="text-sm" />
                </FieldRow>

                <div className="mt-6 mb-4 text-sm font-semibold text-navy/60 uppercase tracking-wider">Call-to-Action Buttons</div>
                <FieldRow label="Primary CTA Label" description='Main button in results (e.g. "Get a Free Quote")'>
                  <Input value={config.results.primaryCtaLabel} onChange={e => updateResults({ primaryCtaLabel: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Primary CTA URL" description='URL to open when primary CTA is clicked'>
                  <Input value={config.results.primaryCtaUrl} onChange={e => updateResults({ primaryCtaUrl: e.target.value })} className="text-sm font-mono" placeholder="https://" />
                </FieldRow>
                <FieldRow label="Secondary CTA Label" description='Secondary button label (e.g. "Download PDF Report")'>
                  <Input value={config.results.secondaryCtaLabel} onChange={e => updateResults({ secondaryCtaLabel: e.target.value })} className="text-sm" />
                </FieldRow>

                <div className="mt-6 mb-4 text-sm font-semibold text-navy/60 uppercase tracking-wider">Disclaimer</div>
                <FieldRow label="Disclaimer Text" description='Shown in the collapsible "About these estimates" section in results'>
                  <Textarea value={config.results.disclaimerText} onChange={e => updateResults({ disclaimerText: e.target.value })} rows={4} className="text-sm" />
                </FieldRow>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ---- FOOTER / ABOUT TAB ---- */}
          <TabsContent value="footer">
            <Card className="shadow-soft border-navy/10 border-t-4 border-t-navy/50 bg-gradient-to-b from-navy/12 to-white">
              <CardContent className="p-6">
                <SectionHeader title="About axiTrust & Footer" description="Controls the footer layout: logo area, contact details, quick links, and Let's Talk form." />
                <FieldRow label="Tagline" description='Main tagline next to the logo (e.g. "Trust Made Simple.")'>
                  <Input value={config.footer.tagline} onChange={e => updateFooter({ tagline: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Tagline Subtitle" description='Subtitle below tagline (e.g. "Technology | Advisory")'>
                  <Input value={config.footer.taglineSubtitle} onChange={e => updateFooter({ taglineSubtitle: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="About Text" description='Short 1–2 sentence about text'>
                  <Textarea value={config.footer.aboutText} onChange={e => updateFooter({ aboutText: e.target.value })} rows={3} className="text-sm" />
                </FieldRow>
                <FieldRow label="Company Description" description='Longer paragraph shown below the tagline in the footer.'>
                  <Textarea value={config.footer.companyDescription} onChange={e => updateFooter({ companyDescription: e.target.value })} rows={4} className="text-sm" />
                </FieldRow>
                <FieldRow label="Contact Email">
                  <Input type="email" value={config.footer.contactEmail} onChange={e => updateFooter({ contactEmail: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Contact Phone">
                  <Input value={config.footer.contactPhone} onChange={e => updateFooter({ contactPhone: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Address Line 1" description="Primary office address (e.g. Delhi NCR)">
                  <Input value={config.footer.addressLine1} onChange={e => updateFooter({ addressLine1: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="Address Line 2" description="Secondary office address (e.g. Mumbai HQ)">
                  <Input value={config.footer.addressLine2} onChange={e => updateFooter({ addressLine2: e.target.value })} className="text-sm" />
                </FieldRow>
                <FieldRow label="LinkedIn URL">
                  <Input value={config.footer.socialLinkedin} onChange={e => updateFooter({ socialLinkedin: e.target.value })} className="text-sm" placeholder="https://linkedin.com/company/..." />
                </FieldRow>
                <FieldRow label="Twitter / X URL">
                  <Input value={config.footer.socialTwitter} onChange={e => updateFooter({ socialTwitter: e.target.value })} className="text-sm" placeholder="https://twitter.com/..." />
                </FieldRow>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
