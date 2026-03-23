import type { CalculatorInputs, BankGuaranteeCosts, SuretyBondCosts, ComparisonResults, CalculationAssumptions } from '@/types/calculator'

export const DEFAULT_ASSUMPTIONS: CalculationAssumptions = {
  // General BG ranges (fallbacks)
  bgCommissionMin: 0.5,
  bgCommissionMax: 5,
  bgMarginMin: 50,
  bgMarginMax: 100,
  bgProcessingFee: 5000,
  bgStampDutyRate: 0.2,
  bgGstRate: 18,
  bgOpportunityCostRate: 8,
  bgFdReturnRate: 7,
  // Scenario-specific BG defaults (2024–25 India context)
  bgSecuredCommissionMin: 0.5,
  bgSecuredCommissionMax: 2,
  bgSecuredMarginMin: 10,
  bgSecuredMarginMax: 25,
  bgUnsecuredCommissionMin: 3,
  bgUnsecuredCommissionMax: 5,
  bgBorrowingInterestMin: 11.5,
  bgBorrowingInterestMax: 30,
  bgBorrowingProcessingFeeRateMin: 1,
  bgBorrowingProcessingFeeRateMax: 2,
  // Custom borrow rate override
  useCustomBorrowRate: false,
  customBorrowRate: 12,
  // Additional margin toggles
  useAdditionalSecuredMargin: false,
  additionalSecuredMarginPercent: 5,
  useAdditionalCashMargin: false,
  additionalCashMarginPercent: 10,
  // Surety bond defaults
  sbBidPremiumMin: 1,
  sbBidPremiumMax: 4,
  sbBidMarginMin: 0,
  sbBidMarginMax: 0,
  sbPerformancePremiumMin: 3.5,
  sbPerformancePremiumMax: 5,
  sbPerformanceMarginMin: 10,
  sbPerformanceMarginMax: 20,
  sbAdvancePremiumMin: 3.5,
  sbAdvancePremiumMax: 5,
  sbAdvanceMarginMin: 10,
  sbAdvanceMarginMax: 20,
  sbProcessingFee: 3000,
  sbGstRate: 18,
  sbFdReturnRate: 7,
  // Issuance timeline
  bgIssuanceMinDays: 14,
  bgIssuanceMaxDays: 28,
  sbIssuanceMinDays: 3,
  sbIssuanceMaxDays: 7
}

// Helper function to map credit rating to score (0-1, where 0 is best)
function getCreditRatingScore(rating: string): number {
  const ratingMap: Record<string, number> = {
    'AAA': 0,
    'AA+': 0.05,
    'AA': 0.1,
    'AA-': 0.15,
    'A+': 0.25,
    'A': 0.35,
    'A-': 0.45,
    'BBB+': 0.55,
    'BBB': 0.65,
    'BBB-': 0.7,
    'BB+': 0.75,
    'BB': 0.8,
    'BB-': 0.85,
    'B+': 0.9,
    'B': 0.95,
    'B-': 0.975,
    'Unrated': 1.0
  }
  return ratingMap[rating] ?? 0.65
}

export function calculateBGCosts(inputs: CalculatorInputs, assumptions: CalculationAssumptions = DEFAULT_ASSUMPTIONS): BankGuaranteeCosts {
  const { guaranteeAmount, tenureMonths, creditRating, bankingRelationship, bgScenario } = inputs

  const ratingScore = getCreditRatingScore(creditRating)
  const relationshipMultiplier = {
    excellent: 0.8,
    good: 0.9,
    average: 1.0,
    new: 1.2
  }[bankingRelationship]

  // Helper to map a min/max % range to a decimal rate using rating score
  // Ensures the result never exceeds the max
  const mapRate = (min: number, max: number) => {
    const rate = (min / 100) + (((max - min) / 100) * ratingScore)
    return Math.min(rate, max / 100)
  }

  // Common pieces
  const processingFee = (assumptions.bgProcessingFee * tenureMonths) / 12
  const stampDuty = guaranteeAmount * (assumptions.bgStampDutyRate / 100)

  if (bgScenario === 'available-credit') {
    // Secured line: lower commission, lower margin
    const baseCommissionRate = mapRate(
      assumptions.bgSecuredCommissionMin ?? assumptions.bgCommissionMin,
      assumptions.bgSecuredCommissionMax ?? assumptions.bgCommissionMax
    ) * relationshipMultiplier

    const commission = (guaranteeAmount * baseCommissionRate * tenureMonths) / 12

    let marginPct = (assumptions.bgSecuredMarginMin != null && assumptions.bgSecuredMarginMax != null)
      ? Math.min(
          (assumptions.bgSecuredMarginMin / 100) + (((assumptions.bgSecuredMarginMax - assumptions.bgSecuredMarginMin) / 100) * ratingScore),
          assumptions.bgSecuredMarginMax / 100
        )
      : Math.min(
          (assumptions.bgMarginMin / 100) + (((assumptions.bgMarginMax - assumptions.bgMarginMin) / 100) * ratingScore),
          assumptions.bgMarginMax / 100
        )
    
    // Apply additional margin if toggle is enabled
    if (assumptions.useAdditionalSecuredMargin) {
      marginPct += (assumptions.additionalSecuredMarginPercent / 100)
    }

    const marginAmount = guaranteeAmount * marginPct

    const gst = (commission + processingFee) * (assumptions.bgGstRate / 100)

    const grossOpp = (marginAmount * (assumptions.bgOpportunityCostRate / 100) * tenureMonths) / 12
    const fdRet = (marginAmount * (assumptions.bgFdReturnRate / 100) * tenureMonths) / 12
    const opportunityCost = Math.max(0, grossOpp - fdRet)

    const totalCost = commission + processingFee + stampDuty + gst + opportunityCost
    const annualizedCost = (totalCost * 12) / tenureMonths

    return {
      commissionRate: baseCommissionRate,
      commission,
      marginRequirement: marginPct,
      marginAmount,
      processingFee,
      stampDuty,
      gst,
      opportunityCost,
      totalCost,
      annualizedCost
    }
  }

  if (bgScenario === 'external-borrowing') {
    // Standard commission & margin, plus interest and loan processing on borrowed margin
    const baseCommissionRate = mapRate(assumptions.bgCommissionMin, assumptions.bgCommissionMax) * relationshipMultiplier
    const commission = (guaranteeAmount * baseCommissionRate * tenureMonths) / 12

    const marginPct = Math.min(
      (assumptions.bgMarginMin / 100) + (((assumptions.bgMarginMax - assumptions.bgMarginMin) / 100) * ratingScore),
      assumptions.bgMarginMax / 100
    )
    const marginAmount = guaranteeAmount * marginPct

    // Borrowing interest on margin
    const borrowRate = assumptions.useCustomBorrowRate 
      ? (assumptions.customBorrowRate / 100)
      : mapRate(assumptions.bgBorrowingInterestMin, assumptions.bgBorrowingInterestMax)
    const borrowingInterest = (marginAmount * borrowRate * tenureMonths) / 12

    // Loan processing fee on borrowed margin (GST applies)
    const processingRate = mapRate(assumptions.bgBorrowingProcessingFeeRateMin, assumptions.bgBorrowingProcessingFeeRateMax)
    const loanProcessingFee = marginAmount * processingRate
    const loanProcessingGst = loanProcessingFee * (assumptions.bgGstRate / 100)

    // GST on bank charges (commission + bank processing) + GST on loan processing
    const gst = ((commission + processingFee) * (assumptions.bgGstRate / 100)) + loanProcessingGst

    // Opportunity cost is negligible when funds are borrowed (capital not tied up)
    const opportunityCost = 0

    const totalCost = commission + processingFee + stampDuty + gst + borrowingInterest + loanProcessingFee
    const annualizedCost = (totalCost * 12) / tenureMonths

    return {
      commissionRate: baseCommissionRate,
      commission,
      marginRequirement: marginPct,
      marginAmount,
      processingFee,
      stampDuty,
      gst,
      borrowingInterest,
      loanProcessingFee,
      loanProcessingGst,
      opportunityCost,
      totalCost,
      annualizedCost
    }
  }

  // cash-collateral (100% margin, unsecured commission range)
  const baseCommissionRate = mapRate(assumptions.bgUnsecuredCommissionMin, assumptions.bgUnsecuredCommissionMax) * relationshipMultiplier
  const commission = (guaranteeAmount * baseCommissionRate * tenureMonths) / 12

  let marginPct = 1 // 100%
  
  // Apply additional margin if toggle is enabled (for risky customers)
  if (assumptions.useAdditionalCashMargin) {
    marginPct += (assumptions.additionalCashMarginPercent / 100)
  }
  
  const marginAmount = guaranteeAmount * marginPct

  const gst = (commission + processingFee) * (assumptions.bgGstRate / 100)

  const grossOpp = (marginAmount * (assumptions.bgOpportunityCostRate / 100) * tenureMonths) / 12
  const fdRet = (marginAmount * (assumptions.bgFdReturnRate / 100) * tenureMonths) / 12
  const opportunityCost = Math.max(0, grossOpp - fdRet)

  const totalCost = commission + processingFee + stampDuty + gst + opportunityCost
  const annualizedCost = (totalCost * 12) / tenureMonths

  return {
    commissionRate: baseCommissionRate,
    commission,
    marginRequirement: marginPct,
    marginAmount,
    processingFee,
    stampDuty,
    gst,
    opportunityCost,
    totalCost,
    annualizedCost
  }
}

export function calculateSBCosts(inputs: CalculatorInputs, assumptions: CalculationAssumptions = DEFAULT_ASSUMPTIONS): SuretyBondCosts {
  const { guaranteeAmount, tenureMonths, creditRating, bondType } = inputs
  
  // Get the appropriate premium and margin ranges based on bond type
  let premiumMin: number, premiumMax: number, marginMin: number, marginMax: number
  
  if (bondType === 'bid') {
    premiumMin = assumptions.sbBidPremiumMin
    premiumMax = assumptions.sbBidPremiumMax
    marginMin = assumptions.sbBidMarginMin
    marginMax = assumptions.sbBidMarginMax
  } else if (bondType === 'performance') {
    premiumMin = assumptions.sbPerformancePremiumMin
    premiumMax = assumptions.sbPerformancePremiumMax
    marginMin = assumptions.sbPerformanceMarginMin
    marginMax = assumptions.sbPerformanceMarginMax
  } else {
    premiumMin = assumptions.sbAdvancePremiumMin
    premiumMax = assumptions.sbAdvancePremiumMax
    marginMin = assumptions.sbAdvanceMarginMin
    marginMax = assumptions.sbAdvanceMarginMax
  }
  
  // Premium rate based on credit rating
  const ratingScore = getCreditRatingScore(creditRating)
  
  // Special handling for Bid bonds with >BBB+ rating (no collateral)
  const isBidBondHighRating = bondType === 'bid' && ratingScore <= 0.55
  
  const premiumRange = (premiumMax - premiumMin) / 100
  const premiumRate = (premiumMin / 100) + (premiumRange * ratingScore)
  
  const annualPremium = guaranteeAmount * premiumRate
  const premium = (annualPremium * tenureMonths) / 12
  
  // Margin money calculation
  let marginMoneyRate = 0
  let marginMoney = 0
  let sbOpportunityCost = 0
  
  if (!isBidBondHighRating) {
    const marginRange = (marginMax - marginMin) / 100
    marginMoneyRate = (marginMin / 100) + (marginRange * ratingScore)
    marginMoney = guaranteeAmount * marginMoneyRate
    
    // Calculate opportunity cost for SB margin money (net of FD returns)
    const grossSBOpportunityCost = (marginMoney * (assumptions.bgOpportunityCostRate / 100) * tenureMonths) / 12
    const sbFdReturns = (marginMoney * (assumptions.sbFdReturnRate / 100) * tenureMonths) / 12
    sbOpportunityCost = Math.max(0, grossSBOpportunityCost - sbFdReturns)
  }
  
  // Annual processing fee from assumptions, pro-rated for tenure
  const processingFee = (assumptions.sbProcessingFee * tenureMonths) / 12
  
  // GST on premium and fees from assumptions
  const gst = (premium + processingFee) * (assumptions.sbGstRate / 100)
  
  const totalCost = premium + processingFee + gst + sbOpportunityCost
  const annualizedCost = (totalCost * 12) / tenureMonths
  
  return {
    premiumRate,
    premium,
    marginMoneyRate,
    marginMoney,
    processingFee,
    gst,
    opportunityCost: sbOpportunityCost,
    totalCost,
    annualizedCost
  }
}

export function calculateComparison(inputs: CalculatorInputs, assumptions: CalculationAssumptions = DEFAULT_ASSUMPTIONS): ComparisonResults {
  const bg = calculateBGCosts(inputs, assumptions)
  const sb = calculateSBCosts(inputs, assumptions)
  
  const savings = bg.totalCost - sb.totalCost
  const savingsPercentage = (savings / bg.totalCost) * 100
  const workingCapitalFreed = bg.marginAmount
  
  // Issuance time in days from assumptions
  const bgIssuanceTime = assumptions.bgIssuanceMinDays + Math.floor(
    Math.random() * (assumptions.bgIssuanceMaxDays - assumptions.bgIssuanceMinDays)
  )
  const sbIssuanceTime = assumptions.sbIssuanceMinDays + Math.floor(
    Math.random() * (assumptions.sbIssuanceMaxDays - assumptions.sbIssuanceMinDays)
  )
  
  return {
    bg,
    sb,
    savings,
    savingsPercentage,
    workingCapitalFreed,
    bgIssuanceTime,
    sbIssuanceTime
  }
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`
  }
  return `₹${amount.toLocaleString('en-IN')}`
}
