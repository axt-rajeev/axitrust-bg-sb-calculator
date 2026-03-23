export type IndustrySector = 'construction' | 'it' | 'manufacturing' | 'infrastructure' | 'energy' | 'other'
export type CreditRating = 'AAA' | 'AA+' | 'AA' | 'AA-' | 'A+' | 'A' | 'A-' | 'BBB+' | 'BBB' | 'BBB-' | 'BB+' | 'BB' | 'BB-' | 'B+' | 'B' | 'B-' | 'Unrated'
export type BankingRelationship = 'excellent' | 'good' | 'average' | 'new'
export type BondType = 'bid' | 'performance' | 'advance'
export type BgScenario = 'available-credit' | 'external-borrowing' | 'cash-collateral'

export interface CalculatorInputs {
  guaranteeAmount: number
  tenureMonths: number
  industry: IndustrySector
  creditRating: CreditRating
  bankingRelationship: BankingRelationship
  bondType: BondType
  bgScenario: BgScenario
}

export interface CalculationAssumptions {
  // Bank Guarantee assumptions
  bgCommissionMin: number  // % per annum
  bgCommissionMax: number  // % per annum
  bgMarginMin: number      // % of guarantee amount
  bgMarginMax: number      // % of guarantee amount
  bgProcessingFee: number         // ₹ per year
  bgStampDutyRate: number     // %
  bgGstRate: number           // %
  bgOpportunityCostRate: number // % annual return on blocked funds
  bgFdReturnRate: number       // % annual FD return rate (reduces net opportunity cost)
  // BG funding scenarios (scenario-specific defaults)
  bgSecuredCommissionMin: number
  bgSecuredCommissionMax: number
  bgSecuredMarginMin: number
  bgSecuredMarginMax: number
  bgUnsecuredCommissionMin: number
  bgUnsecuredCommissionMax: number
  bgBorrowingInterestMin: number
  bgBorrowingInterestMax: number
  bgBorrowingProcessingFeeRateMin: number
  bgBorrowingProcessingFeeRateMax: number
  // Custom borrow rate override
  useCustomBorrowRate: boolean
  customBorrowRate: number
  // Additional margin toggles
  useAdditionalSecuredMargin: boolean
  additionalSecuredMarginPercent: number
  useAdditionalCashMargin: boolean
  additionalCashMarginPercent: number
  
  // Surety Bond assumptions - Bid Bond
  sbBidPremiumMin: number     // % per annum
  sbBidPremiumMax: number     // % per annum
  sbBidMarginMin: number      // % margin money
  sbBidMarginMax: number      // % margin money
  
  // Surety Bond assumptions - Performance Bond
  sbPerformancePremiumMin: number     // % per annum
  sbPerformancePremiumMax: number     // % per annum
  sbPerformanceMarginMin: number      // % margin money
  sbPerformanceMarginMax: number      // % margin money
  
  // Surety Bond assumptions - Advance Bond
  sbAdvancePremiumMin: number     // % per annum
  sbAdvancePremiumMax: number     // % per annum
  sbAdvanceMarginMin: number      // % margin money
  sbAdvanceMarginMax: number      // % margin money
  
  sbProcessingFee: number         // ₹ per year
  sbGstRate: number           // %
  sbFdReturnRate: number       // % annual FD return rate (reduces net opportunity cost)
  
  // Issuance time assumptions
  bgIssuanceMinDays: number
  bgIssuanceMaxDays: number
  sbIssuanceMinDays: number
  sbIssuanceMaxDays: number
}

export interface BankGuaranteeCosts {
  commissionRate: number
  commission: number
  marginRequirement: number
  marginAmount: number
  processingFee: number
  stampDuty: number
  gst: number
  borrowingInterest?: number
  loanProcessingFee?: number
  loanProcessingGst?: number
  opportunityCost: number
  totalCost: number
  annualizedCost: number
}

export interface SuretyBondCosts {
  premiumRate: number
  premium: number
  marginMoneyRate: number
  marginMoney: number
  processingFee: number
  gst: number
  opportunityCost: number
  totalCost: number
  annualizedCost: number
}

export interface ComparisonResults {
  bg: BankGuaranteeCosts
  sb: SuretyBondCosts
  savings: number
  savingsPercentage: number
  workingCapitalFreed: number
  bgIssuanceTime: number
  sbIssuanceTime: number
}

export interface LeadData {
  id?: string
  companyName?: string
  email?: string
  phone?: string
  calculatorInputs: CalculatorInputs
  comparisonResults: ComparisonResults
  createdAt: string
  userId: string
}