import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator as CalcIcon, ArrowRight, ArrowLeft, Building2, Zap, Factory, Fuel, Monitor, MoreHorizontal, FileText, ShieldCheck, Banknote, Info, Settings, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Switch } from '@/components/ui/switch'
import type { CalculatorInputs, ComparisonResults, CalculationAssumptions } from '@/types/calculator'
import { calculateComparison, calculateBGCosts, formatCurrency, DEFAULT_ASSUMPTIONS } from '@/lib/calculator'
import { ResultsDashboard } from '@/components/ResultsDashboard'
import { useAdminConfig } from '@/config/AdminConfigContext'
import { configToAssumptions } from '@/config/configToAssumptions'

// --- Step Indicator ---
function StepIndicator({ currentStep }: { currentStep: number }) {
  const steps = [
    { num: 1, label: 'Your Guarantee' },
    { num: 2, label: 'Your Business' },
    { num: 3, label: 'Bond Details' },
  ]
  return (
    <div className="flex items-center justify-between mb-8 px-2">
      {steps.map((step, idx) => (
        <div key={step.num} className="flex items-center flex-1">
          <div className="flex flex-col items-center flex-shrink-0">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              currentStep > step.num
                ? 'bg-navy text-white shadow-soft'
                : currentStep === step.num
                  ? 'bg-gradient-to-br from-navy to-navy/80 text-white shadow-medium scale-110'
                  : 'bg-muted text-muted-foreground'
            }`}>
              {currentStep > step.num ? <CheckCircle2 className="w-5 h-5" /> : step.num}
            </div>
            <span className={`text-xs mt-1.5 font-medium whitespace-nowrap ${
              currentStep >= step.num ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`flex-1 h-0.5 mx-3 mt-[-18px] rounded-full transition-colors duration-300 ${
              currentStep > step.num ? 'bg-navy' : 'bg-muted'
            }`} />
          )}
        </div>
      ))}
    </div>
  )
}

// --- Industry options with icons ---
const industries = [
  { value: 'construction', label: 'Construction', icon: Building2 },
  { value: 'infrastructure', label: 'Infrastructure', icon: Zap },
  { value: 'manufacturing', label: 'Manufacturing', icon: Factory },
  { value: 'energy', label: 'Energy & Power', icon: Fuel },
  { value: 'it', label: 'IT Services', icon: Monitor },
  { value: 'other', label: 'Other', icon: MoreHorizontal },
] as const

// --- Banking relationship options ---
const bankingOptions = [
  { value: 'excellent' as const, label: '10+ years with my bank' },
  { value: 'good' as const, label: '5-10 years' },
  { value: 'average' as const, label: '1-5 years' },
  { value: 'new' as const, label: 'Less than 1 year' },
]

// --- Bond type cards ---
const bondTypes = [
  { value: 'bid' as const, label: 'Bid Bond', description: 'For submitting tenders (EMD / Security Deposit)', icon: FileText },
  { value: 'performance' as const, label: 'Performance Bond', description: 'Guarantees you will complete the project', icon: ShieldCheck },
  { value: 'advance' as const, label: 'Advance Payment Bond', description: 'Secures advance payments you receive', icon: Banknote },
]

// --- BG Scenario options ---
const bgScenarios = [
  { value: 'available-credit' as const, label: 'I use my existing credit line', description: 'Your bank issues the BG against your existing secured credit facility. Lower commission, but your credit line gets blocked.' },
  { value: 'external-borrowing' as const, label: 'I borrow the money', description: 'You take a separate loan (bank/NBFC) to fund the BG margin. Adds borrowing interest on top of BG costs.' },
  { value: 'cash-collateral' as const, label: 'I deposit cash as collateral', description: 'You park 100% of the BG value as a fixed deposit with the bank. Highest opportunity cost as your entire capital is locked.' },
]

export function Calculator() {
  const { config } = useAdminConfig()
  const assumptions = configToAssumptions(config)
  const { creditRatingGroups, userControls } = config.calculator

  const [step, setStep] = useState(1)
  const [results, setResults] = useState<ComparisonResults | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [localAssumptions, setLocalAssumptions] = useState<CalculationAssumptions>(assumptions)
  const [showAssumptions, setShowAssumptions] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)

  // Form state
  const [guaranteeAmount, setGuaranteeAmount] = useState(10000000) // 1 Cr default
  const [tenureMonths, setTenureMonths] = useState(12)
  const [industry, setIndustry] = useState<string>('construction')
  const [creditRating, setCreditRating] = useState<string>('BBB+')
  const [bankingRelationship, setBankingRelationship] = useState<string>('good')
  const [bondType, setBondType] = useState<string>('performance')
  const [bgScenario, setBgScenario] = useState<string>('available-credit')

  // Live BG cost preview for Step 1
  const [bgPreview, setBgPreview] = useState<number>(0)
  useEffect(() => {
    const previewInputs: CalculatorInputs = {
      guaranteeAmount,
      tenureMonths,
      industry: 'construction',
      creditRating: 'BBB+',
      bankingRelationship: 'good',
      bondType: 'performance',
      bgScenario: 'available-credit',
    }
    const bgCosts = calculateBGCosts(previewInputs, localAssumptions)
    setBgPreview(bgCosts.totalCost)
  }, [guaranteeAmount, tenureMonths, localAssumptions])

  const getFormValues = (): CalculatorInputs => ({
    guaranteeAmount,
    tenureMonths,
    industry: industry as CalculatorInputs['industry'],
    creditRating: creditRating as CalculatorInputs['creditRating'],
    bankingRelationship: bankingRelationship as CalculatorInputs['bankingRelationship'],
    bondType: bondType as CalculatorInputs['bondType'],
    bgScenario: bgScenario as CalculatorInputs['bgScenario'],
  })

  const handleCalculate = () => {
    const inputs = getFormValues()
    const comparisonResults = calculateComparison(inputs, localAssumptions)
    setResults(comparisonResults)
    setShowResults(true)
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 200)
  }

  const updateAssumption = (key: keyof CalculationAssumptions, value: number | boolean) => {
    setLocalAssumptions(prev => ({ ...prev, [key]: value as any }))
    if (results) {
      const updatedResults = calculateComparison(getFormValues(), { ...localAssumptions, [key]: value as any })
      setResults(updatedResults)
    }
  }

  const resetAssumptions = () => {
    setLocalAssumptions(DEFAULT_ASSUMPTIONS)
    if (results) {
      setResults(calculateComparison(getFormValues(), DEFAULT_ASSUMPTIONS))
    }
  }

  const nextStep = () => setStep(s => Math.min(s + 1, 3))
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  return (
    <section className="py-16 md:py-20 px-4 bg-navy" id="calculator">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-white/15 text-white/80 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CalcIcon className="w-4 h-4" />
            Free Comparison Tool
          </div>
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-3">
            Calculate Your Savings
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto">
            Answer a few quick questions to see how much you could save with a surety bond
          </p>
        </motion.div>

        {/* Wizard Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="border-2 border-white/20 shadow-lg overflow-hidden bg-white">
            <CardContent className="p-6 md:p-8">
              <StepIndicator currentStep={step} />

              <AnimatePresence mode="wait">
                {/* === STEP 1: Your Guarantee === */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="font-heading text-xl text-navy mb-1">How much is your guarantee?</h3>
                      <p className="text-sm text-muted-foreground">The total value of the bank guarantee or surety bond you need for your tender or contract</p>
                    </div>

                    {/* Guarantee Amount */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-foreground">Guarantee / Bond Amount</label>
                      <Input
                        type="number"
                        value={guaranteeAmount}
                        onChange={(e) => setGuaranteeAmount(Number(e.target.value) || 0)}
                        className="text-lg font-semibold h-12"
                        placeholder="Enter amount in Rupees"
                      />
                      <div className="flex items-center justify-between">
                        <span className="text-primary font-semibold">{formatCurrency(guaranteeAmount)}</span>
                        <div className="flex gap-2">
                          {userControls.quickAmountPresets.map(amt => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => setGuaranteeAmount(amt)}
                              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                                guaranteeAmount === amt
                                  ? 'bg-primary text-white border-primary'
                                  : 'bg-muted/50 text-muted-foreground border-border hover:border-primary/50'
                              }`}
                            >
                              {formatCurrency(amt)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Tenure */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-foreground">How long do you need it?</label>
                      <Slider
                        min={1}
                        max={60}
                        step={1}
                        value={[tenureMonths]}
                        onValueChange={(vals) => setTenureMonths(vals[0])}
                      />
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <span>1 month</span>
                        <span className="font-bold text-lg text-primary">{tenureMonths} months</span>
                        <span>60 months</span>
                      </div>
                    </div>

                    {/* Live Preview */}
                    {guaranteeAmount >= 100000 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-coral/5 border border-coral/20 p-4"
                      >
                        <p className="text-sm text-foreground/80">
                          For a <strong className="text-navy">{formatCurrency(guaranteeAmount)}</strong> guarantee over <strong className="text-navy">{tenureMonths} months</strong>, your typical Bank Guarantee cost is around{' '}
                          <strong className="text-coral">{formatCurrency(bgPreview)}</strong>.
                          {' '}Let's see if a surety bond can reduce that.
                        </p>
                      </motion.div>
                    )}

                    <div className="flex justify-end pt-2">
                      <Button onClick={nextStep} size="lg" className="rounded-xl px-8">
                        Next: Your Business <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* === STEP 2: Your Business === */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="font-heading text-xl text-navy mb-1">Tell us about your business</h3>
                      <p className="text-sm text-muted-foreground">This helps us estimate the rates you would get from banks and insurers</p>
                    </div>

                    {/* Industry - Icon Cards */}
                    {userControls.showIndustryField && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-foreground">What industry are you in?</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                          {industries.map(ind => {
                            const Icon = ind.icon
                            return (
                              <button
                                key={ind.value}
                                type="button"
                                onClick={() => setIndustry(ind.value)}
                                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all duration-200 ${
                                  industry === ind.value
                                    ? 'border-primary bg-primary/5 shadow-soft'
                                    : 'border-border hover:border-primary/40 hover:bg-muted/30'
                                }`}
                              >
                                <Icon className={`w-5 h-5 ${industry === ind.value ? 'text-primary' : 'text-muted-foreground'}`} />
                                <span className={`text-xs font-medium ${industry === ind.value ? 'text-primary' : 'text-muted-foreground'}`}>
                                  {ind.label}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Credit Rating - Simplified Groups */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-foreground">
                        How would you rate your company's creditworthiness?
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {creditRatingGroups.map(group => (
                          <button
                            key={group.mapsToRating}
                            type="button"
                            onClick={() => setCreditRating(group.mapsToRating)}
                            className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                              creditRating === group.mapsToRating
                                ? 'border-primary bg-primary/5 shadow-soft border-2'
                                : 'border-border hover:border-primary/30 bg-background'
                            }`}
                          >
                            <div className="font-medium text-sm">{group.label}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{group.description}</div>
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">Not sure? Choose "Not sure" and we'll use conservative estimates.</p>
                    </div>

                    {/* Banking Relationship */}
                    {userControls.showBankingRelationshipField && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-foreground">How long have you been with your current bank?</label>
                        <div className="grid grid-cols-2 gap-3">
                          {bankingOptions.map(opt => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setBankingRelationship(opt.value)}
                              className={`p-3 rounded-xl border-2 text-left text-sm transition-all duration-200 ${
                                bankingRelationship === opt.value
                                  ? 'border-primary bg-primary/5 shadow-soft font-medium'
                                  : 'border-border hover:border-primary/30'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between pt-2">
                      <Button variant="outline" onClick={prevStep} size="lg" className="rounded-xl px-6">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back
                      </Button>
                      <Button onClick={nextStep} size="lg" className="rounded-xl px-8">
                        Next: Bond Details <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* === STEP 3: Bond Details === */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="font-heading text-xl text-navy mb-1">What type of bond do you need?</h3>
                      <p className="text-sm text-muted-foreground">This determines the premium rates and collateral requirements</p>
                    </div>

                    {/* Bond Type - Visual Cards */}
                    {userControls.showBondTypeField && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-foreground">Bond type</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {bondTypes.map(bt => {
                            const Icon = bt.icon
                            return (
                              <button
                                key={bt.value}
                                type="button"
                                onClick={() => setBondType(bt.value)}
                                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                                  bondType === bt.value
                                    ? 'border-primary bg-primary/5 shadow-soft'
                                    : 'border-border hover:border-primary/30'
                                }`}
                              >
                                <Icon className={`w-5 h-5 mb-2 ${bondType === bt.value ? 'text-primary' : 'text-muted-foreground'}`} />
                                <div className="font-medium text-sm">{bt.label}</div>
                                <div className="text-xs text-muted-foreground mt-1">{bt.description}</div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* BG Scenario */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-foreground">How do you currently fund your Bank Guarantee margin?</label>
                      <p className="text-xs text-muted-foreground mb-1">This affects how much the bank guarantee really costs you</p>
                      <div className="space-y-3">
                        {bgScenarios.map(sc => (
                          <button
                            key={sc.value}
                            type="button"
                            onClick={() => setBgScenario(sc.value)}
                            className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              bgScenario === sc.value
                                ? 'border-primary bg-primary/5 shadow-soft'
                                : 'border-border hover:border-primary/30'
                            }`}
                          >
                            <div className="font-medium text-sm">{sc.label}</div>
                            <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{sc.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-2">
                      <Button variant="outline" onClick={prevStep} size="lg" className="rounded-xl px-6">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back
                      </Button>
                      <Button
                        onClick={handleCalculate}
                        size="lg"
                        className="rounded-xl px-8 bg-gradient-to-r from-gold to-gold/90 hover:from-gold/90 hover:to-gold text-navy font-semibold shadow-medium hover:shadow-strong hover:scale-105 transition-all duration-300"
                      >
                        Calculate My Savings <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {showResults && results && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-10 space-y-6"
            >
              <ResultsDashboard results={results} inputs={getFormValues()} assumptions={localAssumptions} />

              {/* Advanced Assumptions - After Results */}
              <Collapsible open={showAssumptions} onOpenChange={setShowAssumptions}>
                <CollapsibleTrigger asChild>
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto">
                    <Settings className="w-4 h-4" />
                    {showAssumptions ? 'Hide' : 'Fine-tune your calculation'}
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <Card className="mt-4 border">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-heading text-lg text-navy">Calculation Assumptions</h4>
                        <Button variant="ghost" size="sm" onClick={resetAssumptions} className="text-xs">
                          Reset to defaults
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* BG Assumptions */}
                        <div className="space-y-4">
                          <h5 className="font-medium text-sm text-destructive uppercase tracking-wide">Bank Guarantee</h5>
                          <AssumptionSlider label="Commission Min (%)" value={localAssumptions.bgCommissionMin} min={0.1} max={5} step={0.1} onChange={v => updateAssumption('bgCommissionMin', v)} />
                          <AssumptionSlider label="Commission Max (%)" value={localAssumptions.bgCommissionMax} min={1} max={10} step={0.1} onChange={v => updateAssumption('bgCommissionMax', v)} />
                          <AssumptionSlider label="Margin Min (%)" value={localAssumptions.bgMarginMin} min={10} max={100} step={5} onChange={v => updateAssumption('bgMarginMin', v)} />
                          <AssumptionSlider label="Margin Max (%)" value={localAssumptions.bgMarginMax} min={50} max={100} step={5} onChange={v => updateAssumption('bgMarginMax', v)} />
                          <AssumptionSlider label="Processing Fee (per year)" value={localAssumptions.bgProcessingFee} min={1000} max={25000} step={500} onChange={v => updateAssumption('bgProcessingFee', v)} format="currency" />
                          <AssumptionSlider label="Stamp Duty (%)" value={localAssumptions.bgStampDutyRate} min={0.1} max={0.5} step={0.05} onChange={v => updateAssumption('bgStampDutyRate', v)} />
                          <AssumptionSlider label="Opportunity Cost Rate (%)" value={localAssumptions.bgOpportunityCostRate} min={4} max={15} step={0.5} onChange={v => updateAssumption('bgOpportunityCostRate', v)} />
                          <AssumptionSlider label="FD Return Rate (%)" value={localAssumptions.bgFdReturnRate} min={4} max={9} step={0.25} onChange={v => updateAssumption('bgFdReturnRate', v)} />

                          {bgScenario === 'external-borrowing' && (
                            <>
                              <div className="border-t pt-3 mt-3">
                                <p className="text-xs font-medium text-muted-foreground mb-3">Borrowing Scenario</p>
                                <div className="flex items-center gap-2 mb-3">
                                  <Switch checked={localAssumptions.useCustomBorrowRate} onCheckedChange={v => updateAssumption('useCustomBorrowRate', v)} />
                                  <span className="text-xs">Use custom borrow rate</span>
                                </div>
                                {localAssumptions.useCustomBorrowRate ? (
                                  <AssumptionSlider label="Custom Rate (%)" value={localAssumptions.customBorrowRate} min={8} max={36} step={0.5} onChange={v => updateAssumption('customBorrowRate', v)} />
                                ) : (
                                  <>
                                    <AssumptionSlider label="Borrow Interest Min (%)" value={localAssumptions.bgBorrowingInterestMin} min={8} max={20} step={0.5} onChange={v => updateAssumption('bgBorrowingInterestMin', v)} />
                                    <AssumptionSlider label="Borrow Interest Max (%)" value={localAssumptions.bgBorrowingInterestMax} min={15} max={36} step={0.5} onChange={v => updateAssumption('bgBorrowingInterestMax', v)} />
                                  </>
                                )}
                              </div>
                            </>
                          )}
                        </div>

                        {/* SB Assumptions */}
                        <div className="space-y-4">
                          <h5 className="font-medium text-sm text-primary uppercase tracking-wide">Surety Bond</h5>
                          <AssumptionSlider label={`${bondType === 'bid' ? 'Bid' : bondType === 'performance' ? 'Performance' : 'Advance'} Premium Min (%)`} value={bondType === 'bid' ? localAssumptions.sbBidPremiumMin : bondType === 'performance' ? localAssumptions.sbPerformancePremiumMin : localAssumptions.sbAdvancePremiumMin} min={0.5} max={5} step={0.1} onChange={v => updateAssumption(bondType === 'bid' ? 'sbBidPremiumMin' : bondType === 'performance' ? 'sbPerformancePremiumMin' : 'sbAdvancePremiumMin', v)} />
                          <AssumptionSlider label={`${bondType === 'bid' ? 'Bid' : bondType === 'performance' ? 'Performance' : 'Advance'} Premium Max (%)`} value={bondType === 'bid' ? localAssumptions.sbBidPremiumMax : bondType === 'performance' ? localAssumptions.sbPerformancePremiumMax : localAssumptions.sbAdvancePremiumMax} min={1} max={10} step={0.1} onChange={v => updateAssumption(bondType === 'bid' ? 'sbBidPremiumMax' : bondType === 'performance' ? 'sbPerformancePremiumMax' : 'sbAdvancePremiumMax', v)} />
                          <AssumptionSlider label="Processing Fee (per year)" value={localAssumptions.sbProcessingFee} min={500} max={15000} step={500} onChange={v => updateAssumption('sbProcessingFee', v)} format="currency" />
                          <AssumptionSlider label="SB FD Return Rate (%)" value={localAssumptions.sbFdReturnRate} min={4} max={9} step={0.25} onChange={v => updateAssumption('sbFdReturnRate', v)} />

                          <div className="border-t pt-3 mt-3">
                            <p className="text-xs font-medium text-muted-foreground mb-3">Issuance Timeline (days)</p>
                            <AssumptionSlider label="BG Min Days" value={localAssumptions.bgIssuanceMinDays} min={7} max={30} step={1} onChange={v => updateAssumption('bgIssuanceMinDays', v)} format="days" />
                            <AssumptionSlider label="BG Max Days" value={localAssumptions.bgIssuanceMaxDays} min={14} max={45} step={1} onChange={v => updateAssumption('bgIssuanceMaxDays', v)} format="days" />
                            <AssumptionSlider label="SB Min Days" value={localAssumptions.sbIssuanceMinDays} min={1} max={7} step={1} onChange={v => updateAssumption('sbIssuanceMinDays', v)} format="days" />
                            <AssumptionSlider label="SB Max Days" value={localAssumptions.sbIssuanceMaxDays} min={3} max={14} step={1} onChange={v => updateAssumption('sbIssuanceMaxDays', v)} format="days" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CollapsibleContent>
              </Collapsible>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

// --- Assumption Slider Sub-Component ---
function AssumptionSlider({ label, value, min, max, step, onChange, format }: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format?: 'currency' | 'days'
}) {
  const displayValue = format === 'currency' ? formatCurrency(value) : format === 'days' ? `${value} days` : `${value}%`
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{displayValue}</span>
      </div>
      <Slider min={min} max={max} step={step} value={[value]} onValueChange={vals => onChange(vals[0])} />
    </div>
  )
}
