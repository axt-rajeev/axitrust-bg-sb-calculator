import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, Clock, Wallet, FileText, Info, ChevronDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { ComparisonResults, CalculatorInputs, CalculationAssumptions } from '@/types/calculator'
import { formatCurrency } from '@/lib/calculator'
import { CostBreakdownChart } from '@/components/CostBreakdownChart'
import { LeadCaptureDialog } from '@/components/LeadCaptureDialog'
import { useAdminConfig } from '@/config/AdminConfigContext'
import { configToAssumptions } from '@/config/configToAssumptions'

interface ResultsDashboardProps {
  results: ComparisonResults
  inputs: CalculatorInputs
  assumptions?: CalculationAssumptions
}

function CostLineItem({ label, value, calculation, assumptions: assumptionsText, inlineDetail }: {
  label: string; value: string | number; calculation: string; assumptions: string; inlineDetail?: string
}) {
  const isOpportunity = /opportunity/i.test(label)
  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          <div className={`flex items-center justify-between text-sm px-3 py-2 rounded-lg cursor-help transition-colors ${
            isOpportunity ? 'bg-primary/5 hover:bg-primary/10 border-l-2 border-primary/30' : 'hover:bg-muted/30'
          }`}>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              {label}
              <Info className="w-3 h-3" />
            </span>
            <span className="font-medium text-foreground">
              {typeof value === 'number' ? formatCurrency(value) : value}
              {inlineDetail && <span className="ml-1 text-xs text-muted-foreground">({inlineDetail})</span>}
            </span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="left" className="max-w-xs bg-slate-900 text-slate-50 border-slate-700">
          <div className="space-y-2 text-xs">
            <div><span className="font-semibold text-slate-200">Assumptions:</span> <span className="text-slate-300">{assumptionsText}</span></div>
            <div><span className="font-semibold text-slate-200">Calculation:</span> <span className="font-mono text-slate-300 whitespace-pre-line">{calculation}</span></div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function ResultsDashboard({ results, inputs, assumptions }: ResultsDashboardProps) {
  const { config } = useAdminConfig()
  const { results: resultsConfig } = config
  const resolvedAssumptions = assumptions ?? configToAssumptions(config)

  const [showLeadDialog, setShowLeadDialog] = useState(false)
  const [showDetailed, setShowDetailed] = useState(false)

  const sbCheaper = results.sb.totalCost < results.bg.totalCost
  const savingsAbs = Math.abs(results.savings)
  const diffPct = ((results.bg.totalCost - results.sb.totalCost) / results.bg.totalCost) * 100

  // --- TIER 1: Headline Savings ---
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
        <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-white to-accent/5 shadow-lg overflow-hidden">
          <CardContent className="p-8 text-center">
            {sbCheaper ? (
              <>
                <Badge className="bg-green-500 text-white shadow-sm px-4 py-1.5 mb-4">
                  <TrendingDown className="w-4 h-4 mr-1.5" />
                  Surety Bond saves you {diffPct.toFixed(0)}%
                </Badge>
                <p className="text-sm text-muted-foreground mb-2">{resultsConfig.savingsLabel}</p>
                <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-2">
                  {formatCurrency(savingsAbs)}
                </div>
                <p className="text-muted-foreground">
                  by switching from Bank Guarantee to Surety Bond over {inputs.tenureMonths} months
                </p>
              </>
            ) : (
              <>
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 px-4 py-1.5 mb-4">
                  <Info className="w-4 h-4 mr-1.5" />
                  Bank Guarantee is cheaper in this scenario
                </Badge>
                <p className="text-sm text-muted-foreground mb-2">Cost difference</p>
                <div className="text-5xl md:text-6xl font-bold text-amber-600 mb-2">
                  +{formatCurrency(savingsAbs)}
                </div>
                <p className="text-muted-foreground">
                  BG costs less than SB here, but consider working capital impact below
                </p>
              </>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
              <div className="bg-background/80 rounded-xl p-4 border border-primary/10">
                <Wallet className="w-5 h-5 text-primary mx-auto mb-1.5" />
                <div className="text-xs text-muted-foreground mb-1">{resultsConfig.workingCapitalLabel}</div>
                <div className="text-lg font-bold text-primary">{formatCurrency(results.workingCapitalFreed)}</div>
              </div>
              <div className="bg-background/80 rounded-xl p-4 border border-accent/10">
                <Clock className="w-5 h-5 text-accent mx-auto mb-1.5" />
                <div className="text-xs text-muted-foreground mb-1">{resultsConfig.issuanceLabel}</div>
                <div className="text-lg font-bold text-accent">{results.bgIssuanceTime - results.sbIssuanceTime} days saved</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* --- TIER 2: Simplified Comparison Table --- */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Card className="shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Quick Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 pr-4 font-medium text-muted-foreground"></th>
                    <th className="text-right py-3 px-4 font-semibold text-destructive">Bank Guarantee</th>
                    <th className="text-right py-3 pl-4 font-semibold text-primary">Surety Bond</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-3 pr-4 text-muted-foreground">What you pay (fees/premium)</td>
                    <td className="py-3 px-4 text-right font-medium">{formatCurrency(results.bg.commission + results.bg.processingFee + results.bg.stampDuty + (results.bg.loanProcessingFee || 0))}</td>
                    <td className="py-3 pl-4 text-right font-medium text-primary">{formatCurrency(results.sb.premium + results.sb.processingFee)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-muted-foreground">What gets locked up (margin)</td>
                    <td className="py-3 px-4 text-right font-medium">{formatCurrency(results.bg.marginAmount)}</td>
                    <td className="py-3 pl-4 text-right font-medium text-primary">{formatCurrency(results.sb.marginMoney)}</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-muted-foreground">Taxes (GST)</td>
                    <td className="py-3 px-4 text-right font-medium">{formatCurrency(results.bg.gst)}</td>
                    <td className="py-3 pl-4 text-right font-medium text-primary">{formatCurrency(results.sb.gst)}</td>
                  </tr>
                  {results.bg.borrowingInterest ? (
                    <tr>
                      <td className="py-3 pr-4 text-muted-foreground">Borrowing interest</td>
                      <td className="py-3 px-4 text-right font-medium">{formatCurrency(results.bg.borrowingInterest)}</td>
                      <td className="py-3 pl-4 text-right font-medium text-primary">-</td>
                    </tr>
                  ) : null}
                  <tr className="border-t-2 font-bold text-base">
                    <td className="py-4 pr-4">Total Cost</td>
                    <td className="py-4 px-4 text-right text-destructive">{formatCurrency(results.bg.totalCost)}</td>
                    <td className="py-4 pl-4 text-right text-primary">{formatCurrency(results.sb.totalCost)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 text-xs text-muted-foreground">Issuance time</td>
                    <td className="py-2 px-4 text-right text-xs text-muted-foreground">{results.bgIssuanceTime} days</td>
                    <td className="py-2 pl-4 text-right text-xs text-primary">{results.sbIssuanceTime} days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* --- TIER 3: Detailed Breakdown (collapsed) --- */}
      <Collapsible open={showDetailed} onOpenChange={setShowDetailed}>
        <CollapsibleTrigger asChild>
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto">
            <ChevronDown className={`w-4 h-4 transition-transform ${showDetailed ? 'rotate-180' : ''}`} />
            {showDetailed ? 'Hide detailed breakdown' : 'See detailed breakdown with calculations'}
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
            <Card className="shadow-md">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* BG Detail */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-sm text-destructive uppercase tracking-wide pb-2 border-b border-destructive/20">Bank Guarantee</h4>
                    <CostLineItem
                      label={`Commission (${(results.bg.commissionRate * 100).toFixed(2)}%)`}
                      value={results.bg.commission}
                      assumptions={`Commission: ${resolvedAssumptions.bgCommissionMin}-${resolvedAssumptions.bgCommissionMax}% p.a., adjusted for credit rating (${inputs.creditRating})`}
                      calculation={`${formatCurrency(inputs.guaranteeAmount)} x ${(results.bg.commissionRate * 100).toFixed(2)}% x ${inputs.tenureMonths}/12 = ${formatCurrency(results.bg.commission)}`}
                    />
                    <CostLineItem
                      label={`Margin (${(results.bg.marginRequirement * 100).toFixed(0)}%)`}
                      value={results.bg.marginAmount}
                      assumptions={`Margin: ${resolvedAssumptions.bgMarginMin}-${resolvedAssumptions.bgMarginMax}%, adjusted for credit rating`}
                      calculation={`${formatCurrency(inputs.guaranteeAmount)} x ${(results.bg.marginRequirement * 100).toFixed(0)}% = ${formatCurrency(results.bg.marginAmount)}`}
                    />
                    <CostLineItem label="Processing Fee" value={results.bg.processingFee} assumptions={`${formatCurrency(resolvedAssumptions.bgProcessingFee)}/year`} calculation={`${formatCurrency(resolvedAssumptions.bgProcessingFee)} x ${inputs.tenureMonths}/12`} />
                    {inputs.bgScenario === 'external-borrowing' && results.bg.borrowingInterest ? (
                      <CostLineItem label="Borrowing Interest" value={results.bg.borrowingInterest} assumptions={`Interest on borrowed margin`} calculation={`Margin x interest rate x tenure`} />
                    ) : null}
                    <CostLineItem label="Stamp Duty" value={results.bg.stampDuty} assumptions={`${resolvedAssumptions.bgStampDutyRate}%`} calculation={`${formatCurrency(inputs.guaranteeAmount)} x ${resolvedAssumptions.bgStampDutyRate}%`} />
                    <CostLineItem label={`GST (${resolvedAssumptions.bgGstRate}%)`} value={results.bg.gst} assumptions={`GST on applicable fees`} calculation={`GST computed on eligible charges`} />
                    <CostLineItem label="Opportunity Cost" value={results.bg.opportunityCost} assumptions={`Return rate: ${resolvedAssumptions.bgOpportunityCostRate}%, FD rate: ${resolvedAssumptions.bgFdReturnRate}%`} calculation={`Net of FD returns on blocked margin`} />
                    <div className="flex justify-between items-center font-bold pt-3 mt-2 border-t-2 border-destructive/20 bg-destructive/5 px-3 py-3 rounded-lg">
                      <span>Total Cost</span>
                      <span className="text-destructive">{formatCurrency(results.bg.totalCost)}</span>
                    </div>
                  </div>

                  {/* SB Detail */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-sm text-primary uppercase tracking-wide pb-2 border-b border-primary/20">Surety Bond</h4>
                    <CostLineItem
                      label={`Premium (${(results.sb.premiumRate * 100).toFixed(2)}%)`}
                      value={results.sb.premium}
                      assumptions={`Premium adjusted for credit rating (${inputs.creditRating})`}
                      calculation={`${formatCurrency(inputs.guaranteeAmount)} x ${(results.sb.premiumRate * 100).toFixed(2)}% x ${inputs.tenureMonths}/12`}
                    />
                    <CostLineItem
                      label={results.sb.marginMoney > 0 ? `Margin Money (${(results.sb.marginMoneyRate * 100).toFixed(0)}%)` : 'Margin Money'}
                      value={results.sb.marginMoney > 0 ? results.sb.marginMoney : '\u20B90'}
                      assumptions={results.sb.marginMoney > 0 ? 'Margin based on bond type and rating' : 'No margin required'}
                      calculation={results.sb.marginMoney > 0 ? `${formatCurrency(inputs.guaranteeAmount)} x ${(results.sb.marginMoneyRate * 100).toFixed(0)}%` : 'Not applicable'}
                    />
                    <CostLineItem label="Processing Fee" value={results.sb.processingFee} assumptions={`${formatCurrency(resolvedAssumptions.sbProcessingFee)}/year`} calculation={`${formatCurrency(resolvedAssumptions.sbProcessingFee)} x ${inputs.tenureMonths}/12`} />
                    <CostLineItem label="Stamp Duty" value="\u20B90" assumptions="Not applicable for surety bonds" calculation="Not applicable" />
                    <CostLineItem label={`GST (${resolvedAssumptions.sbGstRate}%)`} value={results.sb.gst} assumptions={`GST on premium + processing fee`} calculation={`(Premium + Fee) x ${resolvedAssumptions.sbGstRate}%`} />
                    <CostLineItem label="Opportunity Cost" value={results.sb.opportunityCost} assumptions={results.sb.marginMoney > 0 ? 'Net of FD returns on margin' : 'Minimal collateral'} calculation={results.sb.marginMoney > 0 ? 'Net of FD returns' : 'Negligible'} />
                    <div className="flex justify-between items-center font-bold pt-3 mt-2 border-t-2 border-primary/20 bg-primary/5 px-3 py-3 rounded-lg">
                      <span>Total Cost</span>
                      <span className="text-primary">{formatCurrency(results.sb.totalCost)}</span>
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="mt-8 pt-6 border-t">
                  <h4 className="font-bold text-sm uppercase tracking-wide mb-4">Visual Cost Breakdown</h4>
                  <CostBreakdownChart results={results} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </CollapsibleContent>
      </Collapsible>

      {/* Disclaimer */}
      <Collapsible>
        <CollapsibleTrigger asChild>
          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mx-auto">
            <Info className="w-3 h-3" /> About these estimates
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="text-xs text-muted-foreground text-center max-w-2xl mx-auto mt-2 leading-relaxed">
            {resultsConfig.disclaimerText}
          </p>
        </CollapsibleContent>
      </Collapsible>

      {/* CTAs */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="flex flex-col sm:flex-row gap-3">
        <Button size="lg" className="flex-1" onClick={() => setShowLeadDialog(true)}>
          <FileText className="w-4 h-4 mr-2" />
          {resultsConfig.primaryCtaLabel}
        </Button>
        <Button size="lg" variant="outline" className="flex-1" onClick={() => setShowLeadDialog(true)}>
          {resultsConfig.secondaryCtaLabel}
        </Button>
      </motion.div>

      <LeadCaptureDialog open={showLeadDialog} onOpenChange={setShowLeadDialog} inputs={inputs} results={results} />
    </div>
  )
}
