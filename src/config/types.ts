export interface HeroConfig {
  badgeText: string
  heading: string
  subheading: string
  metric1Value: string
  metric1Label: string
  metric2Value: string
  metric2Label: string
  metric3Value: string
  metric3Label: string
  cta1Label: string
  cta2Label: string
}

export interface StatCard {
  value: string
  label: string
  color: 'coral' | 'periwinkle' | 'mint'
}

export interface Logo {
  name: string
  url: string
  width?: number
}

export interface TrustConfig {
  sectionLabel: string
  marqueeLabel: string
  marqueeSubLabel: string
  stats: [StatCard, StatCard, StatCard, StatCard]
  logos: Logo[]
}

export interface EducationStep {
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface EducationConfig {
  sectionLabel: string
  heading: string
  subheading: string
  steps: [EducationStep, EducationStep, EducationStep]
  faqs: FaqItem[]
}

export interface CreditRatingGroup {
  label: string
  description: string
  tooltip: string
  mapsToRating: string
  riskScore: number
}

export interface UserFieldControl {
  visible: boolean
  userEditable: boolean
  userMin?: number
  userMax?: number
}

export interface UserControls {
  showIndustryField: boolean
  showCreditRatingField: boolean
  showBankingRelationshipField: boolean
  showBondTypeField: boolean
  showBgScenarioField: boolean
  showAdvancedAssumptions: boolean
  allowCustomBgRate: boolean
  allowCustomBorrowRate: boolean
  quickAmountPresets: number[]
}

export interface AssumptionParam {
  value: number
  label: string
  description: string
  unit: string
  min: number
  max: number
  step: number
  userEditable: boolean
  userMin?: number
  userMax?: number
}

export interface BooleanAssumptionParam {
  value: boolean
  label: string
  description: string
}

export interface CalculatorConfig {
  params: {
    bgCommissionMin: AssumptionParam
    bgCommissionMax: AssumptionParam
    bgMarginMin: AssumptionParam
    bgMarginMax: AssumptionParam
    bgProcessingFee: AssumptionParam
    bgStampDutyRate: AssumptionParam
    bgGstRate: AssumptionParam
    bgOpportunityCostRate: AssumptionParam
    bgFdReturnRate: AssumptionParam
    bgSecuredCommissionMin: AssumptionParam
    bgSecuredCommissionMax: AssumptionParam
    bgSecuredMarginMin: AssumptionParam
    bgSecuredMarginMax: AssumptionParam
    bgUnsecuredCommissionMin: AssumptionParam
    bgUnsecuredCommissionMax: AssumptionParam
    bgBorrowingInterestMin: AssumptionParam
    bgBorrowingInterestMax: AssumptionParam
    bgBorrowingProcessingFeeRateMin: AssumptionParam
    bgBorrowingProcessingFeeRateMax: AssumptionParam
    customBorrowRate: AssumptionParam
    additionalSecuredMarginPercent: AssumptionParam
    additionalCashMarginPercent: AssumptionParam
    sbBidPremiumMin: AssumptionParam
    sbBidPremiumMax: AssumptionParam
    sbBidMarginMin: AssumptionParam
    sbBidMarginMax: AssumptionParam
    sbPerformancePremiumMin: AssumptionParam
    sbPerformancePremiumMax: AssumptionParam
    sbPerformanceMarginMin: AssumptionParam
    sbPerformanceMarginMax: AssumptionParam
    sbAdvancePremiumMin: AssumptionParam
    sbAdvancePremiumMax: AssumptionParam
    sbAdvanceMarginMin: AssumptionParam
    sbAdvanceMarginMax: AssumptionParam
    sbProcessingFee: AssumptionParam
    sbGstRate: AssumptionParam
    sbFdReturnRate: AssumptionParam
    bgIssuanceMinDays: AssumptionParam
    bgIssuanceMaxDays: AssumptionParam
    sbIssuanceMinDays: AssumptionParam
    sbIssuanceMaxDays: AssumptionParam
  }
  booleans: {
    useCustomBorrowRate: BooleanAssumptionParam
    useAdditionalSecuredMargin: BooleanAssumptionParam
    useAdditionalCashMargin: BooleanAssumptionParam
  }
  creditRatingGroups: [CreditRatingGroup, CreditRatingGroup, CreditRatingGroup, CreditRatingGroup]
  userControls: UserControls
}

export interface ResultsConfig {
  primaryCtaLabel: string
  primaryCtaUrl: string
  secondaryCtaLabel: string
  disclaimerText: string
  savingsLabel: string
  workingCapitalLabel: string
  issuanceLabel: string
}

export interface HelpConfig {
  pageTitle: string
  pageSubtitle: string
  overviewText: string
}

export interface FooterQuickLink {
  label: string
  url: string
  external?: boolean
}

export interface FooterConfig {
  aboutText: string
  tagline: string
  taglineSubtitle: string
  companyDescription: string
  contactEmail: string
  contactPhone: string
  addressLine1: string
  addressLine2: string
  socialLinkedin: string
  socialTwitter: string
  quickLinks: FooterQuickLink[]
}

export interface AdminConfig {
  hero: HeroConfig
  trust: TrustConfig
  education: EducationConfig
  calculator: CalculatorConfig
  results: ResultsConfig
  help: HelpConfig
  footer: FooterConfig
}
