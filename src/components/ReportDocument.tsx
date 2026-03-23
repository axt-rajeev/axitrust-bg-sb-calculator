import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer'
import type { CalculatorInputs, ComparisonResults } from '@/types/calculator'

// ── Brand Colors ──
const C = {
  navy: '#172133',
  navyLight: '#1E2D42',
  coral: '#FF8B8B',
  coralBg: '#FFF5F5',
  periwinkle: '#7B92FF',
  periwinkleBg: '#EEF1FF',
  mint: '#5FD0B8',
  mintBg: '#E8F9F3',
  gold: '#F5C518',
  goldBg: '#FFFBEB',
  white: '#FFFFFF',
  softGray: '#F5F7FA',
  border: '#E8ECF2',
  textGray: '#64748B',
  textLight: '#94A3B8',
  textDark: '#0F172A',
  greenDark: '#0D7C50',
}

// ── Styles ──
const s = StyleSheet.create({
  // Cover
  coverPage: { padding: 0, backgroundColor: C.navy, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' },
  coverAccentTop: { position: 'absolute', top: 0, left: 0, right: 0, height: 4, backgroundColor: C.coral },
  coverLogo: { width: 160, height: 160, marginBottom: 30 },
  coverTitle: { fontSize: 28, fontWeight: 'bold', color: C.white, textAlign: 'center', marginBottom: 8, paddingHorizontal: 60 },
  coverSubtitle: { fontSize: 16, color: C.periwinkle, textAlign: 'center', marginBottom: 40 },
  coverPrepared: { fontSize: 10, color: C.textLight, textAlign: 'center', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 2 },
  coverCompany: { fontSize: 20, fontWeight: 'bold', color: C.white, textAlign: 'center', marginBottom: 24, paddingHorizontal: 40, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderRadius: 8 },
  coverDate: { fontSize: 11, color: C.textLight, textAlign: 'center' },
  coverConfidential: { position: 'absolute', bottom: 30, left: 0, right: 0, textAlign: 'center', fontSize: 8, color: 'rgba(255,255,255,0.4)' },
  triColorBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', height: 6 },
  triColorSegment: { flex: 1, height: 6 },

  // Content pages
  page: { padding: 50, paddingTop: 30, paddingBottom: 70, fontSize: 10, fontFamily: 'Helvetica', color: C.textDark, lineHeight: 1.65 },

  // Page header band
  headerBand: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.navy, marginHorizontal: -50, marginTop: -30, paddingHorizontal: 20, paddingVertical: 14, marginBottom: 20 },
  headerIcon: { width: 18, height: 18, marginRight: 10 },
  headerTitle: { fontSize: 14, fontWeight: 'bold', color: C.white },

  // Page footer
  footer: { position: 'absolute', bottom: 15, left: 30, right: 30, borderTopWidth: 0.5, borderTopColor: C.border, paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between' },
  footerText: { fontSize: 7, color: C.textGray },

  // Section titles
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 14, color: C.navy },
  sectionTitleAccent: { fontSize: 16, fontWeight: 'bold', marginBottom: 4, color: C.navy },
  sectionAccentBar: { height: 3, width: 50, marginBottom: 14 },
  subsectionTitle: { fontSize: 12, fontWeight: 'bold', marginTop: 16, marginBottom: 8, color: C.navy },

  // Paragraph
  para: { marginBottom: 10, textAlign: 'justify', fontSize: 10, lineHeight: 1.65 },
  paraSmall: { marginBottom: 8, fontSize: 9, lineHeight: 1.6, color: C.textGray },

  // Cards row
  cardsRow: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  card: { flex: 1, padding: 14, backgroundColor: C.softGray, borderRadius: 4 },
  cardAccentTop: { height: 3, borderRadius: 2, marginBottom: 10 },
  cardTitle: { fontSize: 10, fontWeight: 'bold', marginBottom: 4, color: C.navy },
  cardText: { fontSize: 9, color: C.textGray, lineHeight: 1.5 },

  // Data card (metric)
  dataCard: { flex: 1, padding: 14, backgroundColor: C.white, borderWidth: 0.5, borderColor: C.border, borderRadius: 4 },
  dataCardTopBar: { height: 4, marginBottom: 10, marginHorizontal: -14, marginTop: -14, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  dataCardLabel: { fontSize: 8, color: C.textGray, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  dataCardValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  dataCardSubtext: { fontSize: 8, color: C.textGray },

  // Callout box
  calloutBox: { padding: 14, borderLeftWidth: 4, borderRadius: 4, marginVertical: 12 },
  calloutTitle: { fontSize: 11, fontWeight: 'bold', marginBottom: 6 },
  calloutText: { fontSize: 9, lineHeight: 1.6 },

  // Info grid
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 10 },
  infoItem: { width: '48%', padding: 10, backgroundColor: C.softGray, borderRadius: 4 },
  infoLabel: { fontSize: 8, color: C.textGray, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  infoValue: { fontSize: 11, fontWeight: 'bold', color: C.navy },

  // Table
  table: { marginVertical: 12 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: C.border, paddingVertical: 8 },
  tableHeader: { backgroundColor: C.navy, borderBottomWidth: 0 },
  tableHeaderText: { color: C.white, fontWeight: 'bold', fontSize: 9 },
  tableCell: { flex: 1, paddingHorizontal: 8, fontSize: 9 },
  tableCellBold: { flex: 1, paddingHorizontal: 8, fontSize: 9, fontWeight: 'bold' },
  tableAlt: { backgroundColor: C.softGray },

  // Bullet list
  bulletList: { marginLeft: 10, marginVertical: 8 },
  bulletItem: { flexDirection: 'row', marginBottom: 8 },
  bulletPoint: { width: 14, fontWeight: 'bold', fontSize: 10 },
  bulletText: { flex: 1, fontSize: 9, lineHeight: 1.55 },

  // Two column
  twoCol: { flexDirection: 'row', gap: 12, marginVertical: 10 },
  col: { flex: 1 },
  colHeader: { paddingVertical: 8, paddingHorizontal: 10, marginBottom: 8, borderRadius: 4 },
  colHeaderText: { fontSize: 10, fontWeight: 'bold', color: C.white },

  // Visual bar
  barContainer: { marginVertical: 6 },
  barLabel: { fontSize: 9, marginBottom: 3, color: C.textGray },
  barTrack: { height: 20, borderRadius: 4, flexDirection: 'row', alignItems: 'center', paddingLeft: 8 },
  barText: { fontSize: 8, fontWeight: 'bold', color: C.white },

  // Disclaimer styles
  disclaimerTier1: { padding: 16, borderLeftWidth: 4, borderLeftColor: C.navy, backgroundColor: C.softGray, borderRadius: 4, marginBottom: 16 },
  disclaimerTier2: { fontSize: 8, color: C.textGray, lineHeight: 1.7 },
  disclaimerSectionTitle: { fontSize: 9, fontWeight: 'bold', color: C.textDark, marginBottom: 4, marginTop: 10 },
})

// ── Helpers ──
interface ReportDocumentProps {
  companyName: string
  email: string
  phone?: string
  inputs: CalculatorInputs
  results: ComparisonResults
}

const fmt = (v: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(v)

const PageHeader = ({ title }: { title: string }) => (
  <View style={s.headerBand}>
    <Image src="/axT_favicon_coloured_variant_transparent_bg.png" style={s.headerIcon} />
    <Text style={s.headerTitle}>{title}</Text>
  </View>
)

const PageFooter = ({ pageNumber }: { pageNumber: number }) => (
  <View style={s.footer}>
    <Text style={s.footerText}>axiTrust | Technology & Consulting</Text>
    <Text style={s.footerText}>Confidential</Text>
    <Text style={s.footerText}>Page {pageNumber}</Text>
  </View>
)

const CalloutBox = ({ title, children, variant = 'mint' }: { title: string; children: React.ReactNode; variant?: 'coral' | 'mint' | 'periwinkle' | 'navy' | 'gold' }) => {
  const colors: Record<string, { border: string; bg: string; titleColor: string; textColor: string }> = {
    coral: { border: C.coral, bg: C.coralBg, titleColor: C.navy, textColor: C.textDark },
    mint: { border: C.mint, bg: C.mintBg, titleColor: C.navy, textColor: C.textDark },
    periwinkle: { border: C.periwinkle, bg: C.periwinkleBg, titleColor: C.navy, textColor: C.textDark },
    navy: { border: C.navy, bg: C.navy, titleColor: C.gold, textColor: C.white },
    gold: { border: C.gold, bg: C.goldBg, titleColor: C.navy, textColor: C.textDark },
  }
  const c = colors[variant]
  return (
    <View style={[s.calloutBox, { borderLeftColor: c.border, backgroundColor: c.bg }]}>
      <Text style={[s.calloutTitle, { color: c.titleColor }]}>{title}</Text>
      <View>{children}</View>
    </View>
  )
}

const TriColorBar = () => (
  <View style={s.triColorBar}>
    <View style={[s.triColorSegment, { backgroundColor: C.coral }]} />
    <View style={[s.triColorSegment, { backgroundColor: C.periwinkle }]} />
    <View style={[s.triColorSegment, { backgroundColor: C.mint }]} />
  </View>
)

// ── Main Component ──
export function ReportDocument({ companyName, email, phone, inputs, results }: ReportDocumentProps) {
  const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
  const sbRecommended = results.savings > 0
  const savingsAbs = Math.abs(results.savings)

  return (
    <Document>
      {/* ═══════════════════════ PAGE 1: COVER ═══════════════════════ */}
      <Page size="A4" style={s.coverPage}>
        <View style={s.coverAccentTop} />
        <Image src="/axT_logo_white_variant_transparent_bg.png" style={s.coverLogo} />
        <Text style={s.coverTitle}>Bank Guarantee vs. Surety Bond</Text>
        <Text style={s.coverSubtitle}>Comprehensive Comparison Report</Text>
        <Text style={s.coverPrepared}>Prepared exclusively for</Text>
        <Text style={s.coverCompany}>{companyName}</Text>
        <Text style={s.coverDate}>{currentDate}</Text>
        <Text style={s.coverConfidential}>Confidential & Proprietary — axiTrust Technology & Consulting</Text>
        <TriColorBar />
      </Page>

      {/* ═══════════════════════ PAGE 2: EXECUTIVE SUMMARY ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Executive Summary" />

        <Text style={s.para}>
          Dear {companyName}, this report provides a comprehensive analysis of Bank Guarantees versus Surety Bonds for your {inputs.industry} sector operations, based on a guarantee requirement of ₹{fmt(inputs.guaranteeAmount)} over {inputs.tenureMonths} months.
        </Text>

        {/* Three metric cards */}
        <View style={s.cardsRow}>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.mint }]} />
            <Text style={s.dataCardLabel}>Potential Savings</Text>
            <Text style={[s.dataCardValue, { color: sbRecommended ? C.mint : C.periwinkle }]}>₹{fmt(savingsAbs)}</Text>
            <Text style={s.dataCardSubtext}>{results.savingsPercentage.toFixed(1)}% {sbRecommended ? 'lower with Surety Bond' : 'difference'}</Text>
          </View>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.periwinkle }]} />
            <Text style={s.dataCardLabel}>Working Capital Freed</Text>
            <Text style={[s.dataCardValue, { color: C.periwinkle }]}>₹{fmt(results.workingCapitalFreed)}</Text>
            <Text style={s.dataCardSubtext}>No longer locked as margin</Text>
          </View>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.coral }]} />
            <Text style={s.dataCardLabel}>Faster Issuance</Text>
            <Text style={[s.dataCardValue, { color: C.coral }]}>{results.sbIssuanceTime} days</Text>
            <Text style={s.dataCardSubtext}>vs {results.bgIssuanceTime} days for BG</Text>
          </View>
        </View>

        {/* Recommendation callout */}
        <CalloutBox title={sbRecommended ? '✓ Surety Bond Recommended' : '⚖ Bank Guarantee is Cost-Competitive'} variant={sbRecommended ? 'mint' : 'periwinkle'}>
          <Text style={s.calloutText}>
            {sbRecommended
              ? `Based on your profile, a Surety Bond can save your business ₹${fmt(results.savings)} compared to a Bank Guarantee, while freeing up ₹${fmt(results.workingCapitalFreed)} in working capital. We strongly recommend exploring surety bonds for this requirement.`
              : `For this specific requirement, a Bank Guarantee is marginally more cost-effective by ₹${fmt(savingsAbs)}. However, the strategic value of ₹${fmt(results.workingCapitalFreed)} in freed working capital makes Surety Bonds worth serious consideration. Read on for the full picture.`
            }
          </Text>
        </CalloutBox>

        {/* Table of contents */}
        <Text style={[s.subsectionTitle, { marginTop: 20 }]}>What's Inside This Report</Text>
        <View style={s.bulletList}>
          {['Understanding Surety Bonds — How they work and why they matter',
            'Benefits for Your Business — Working capital, credit, and growth impact',
            'Analysis Parameters — Your inputs and our calculation methodology',
            'Detailed Cost Comparison — Side-by-side breakdown with savings',
            'Recommendation & Strategy — Our guidance and next steps',
            'About axiTrust — Our technology and consulting expertise',
          ].map((item, i) => (
            <View style={s.bulletItem} key={i}>
              <Text style={[s.bulletPoint, { color: [C.coral, C.periwinkle, C.mint, C.coral, C.periwinkle, C.mint][i] }]}>{i + 1}.</Text>
              <Text style={s.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        <PageFooter pageNumber={1} />
      </Page>

      {/* ═══════════════════════ PAGE 3: UNDERSTANDING SURETY BONDS ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Understanding Surety Bonds" />

        <Text style={s.para}>
          Imagine your business wins a ₹5 crore government contract. The project owner needs a guarantee that you will deliver. Traditionally, you would approach your bank for a Bank Guarantee — locking up lakhs in margin money. A Surety Bond achieves the same protection for the project owner, but without blocking your capital.
        </Text>

        {/* Three party cards */}
        <Text style={s.subsectionTitle}>The Three Parties</Text>
        <View style={s.cardsRow}>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.coral }]} />
            <Text style={s.cardTitle}>Principal (You)</Text>
            <Text style={s.cardText}>The business that needs the guarantee. Pays a small annual premium instead of locking capital.</Text>
          </View>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.periwinkle }]} />
            <Text style={s.cardTitle}>Obligee (Project Owner)</Text>
            <Text style={s.cardText}>The government body or company requiring the guarantee. Gets identical protection as a BG.</Text>
          </View>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.mint }]} />
            <Text style={s.cardTitle}>Surety (Insurer)</Text>
            <Text style={s.cardText}>A licensed insurance company that guarantees your performance. Regulated by IRDAI.</Text>
          </View>
        </View>

        {/* Bond types */}
        <Text style={s.subsectionTitle}>Types of Surety Bonds</Text>
        <View style={s.twoCol}>
          <View style={s.col}>
            <View style={[s.calloutBox, { borderLeftColor: C.coral, backgroundColor: C.coralBg, marginVertical: 4, padding: 10 }]}>
              <Text style={[s.calloutTitle, { fontSize: 10 }]}>Bid Bonds</Text>
              <Text style={[s.calloutText, { fontSize: 8 }]}>Guarantee you will enter the contract if your bid is accepted.</Text>
            </View>
            <View style={[s.calloutBox, { borderLeftColor: C.mint, backgroundColor: C.mintBg, marginVertical: 4, padding: 10 }]}>
              <Text style={[s.calloutTitle, { fontSize: 10 }]}>Advance Payment Bonds</Text>
              <Text style={[s.calloutText, { fontSize: 8 }]}>Protect against misuse of advance payments.</Text>
            </View>
          </View>
          <View style={s.col}>
            <View style={[s.calloutBox, { borderLeftColor: C.periwinkle, backgroundColor: C.periwinkleBg, marginVertical: 4, padding: 10 }]}>
              <Text style={[s.calloutTitle, { fontSize: 10 }]}>Performance Bonds</Text>
              <Text style={[s.calloutText, { fontSize: 8 }]}>Ensure project completion per contract terms.</Text>
            </View>
            <View style={[s.calloutBox, { borderLeftColor: C.gold, backgroundColor: C.goldBg, marginVertical: 4, padding: 10 }]}>
              <Text style={[s.calloutTitle, { fontSize: 10 }]}>Retention Money Bonds</Text>
              <Text style={[s.calloutText, { fontSize: 8 }]}>Receive retention money early while maintaining protection.</Text>
            </View>
          </View>
        </View>

        {/* BG vs SB */}
        <Text style={s.subsectionTitle}>How They Differ from Bank Guarantees</Text>
        <View style={s.twoCol}>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.periwinkle }]}>
              <Text style={s.colHeaderText}>Bank Guarantee</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}>Requires 50–100% margin deposit</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}>Blocks bank credit lines</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}>2–4 weeks issuance time</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}>Financial instrument (banking product)</Text></View>
            </View>
          </View>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.mint }]}>
              <Text style={s.colHeaderText}>Surety Bond</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}>Minimal to zero collateral required</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}>Preserves credit lines for growth</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}>3–7 days issuance time</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}>Risk-assessed (insurance product, IRDAI regulated)</Text></View>
            </View>
          </View>
        </View>

        <CalloutBox title="Key Regulatory Development" variant="navy">
          <Text style={[s.calloutText, { color: C.white }]}>
            IRDAI has reduced solvency requirements to 1.5x and removed the 30% exposure limit. NHAI alone has issued over ₹10,000 crores in surety bonds, demonstrating government confidence in this instrument.
          </Text>
        </CalloutBox>

        <PageFooter pageNumber={2} />
      </Page>

      {/* ═══════════════════════ PAGE 4: WHY SURETY BONDS MATTER ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Why Surety Bonds Matter for Your Business" />

        <Text style={s.para}>
          Beyond the direct cost comparison, surety bonds offer strategic advantages that transform how businesses manage working capital and pursue growth.
        </Text>

        {/* Working Capital */}
        <View style={[s.calloutBox, { borderLeftColor: C.mint, backgroundColor: C.mintBg }]}>
          <Text style={s.calloutTitle}>Working Capital Freedom</Text>
          <Text style={s.calloutText}>
            For your ₹{fmt(inputs.guaranteeAmount)} guarantee, a Bank Guarantee would lock approximately ₹{fmt(results.bg.marginAmount)} in margin. With a Surety Bond, this capital stays available for operations — purchasing materials, hiring, or bidding on additional projects.
          </Text>
        </View>

        <View style={[s.calloutBox, { borderLeftColor: C.periwinkle, backgroundColor: C.periwinkleBg }]}>
          <Text style={s.calloutTitle}>Credit Line Optimization</Text>
          <Text style={s.calloutText}>
            Bank Guarantee margins consume your credit facilities. By switching to Surety Bonds, you free up bank credit lines for trade finance, working capital loans, or Letters of Credit — more productive uses that directly support revenue growth.
          </Text>
        </View>

        <View style={[s.calloutBox, { borderLeftColor: C.coral, backgroundColor: C.coralBg }]}>
          <Text style={s.calloutTitle}>Scalability & Growth</Text>
          <Text style={s.calloutText}>
            Without proportionally increasing collateral for each new project, your business can take on multiple contracts simultaneously. This is especially transformative for growing MSMEs competing for government tenders.
          </Text>
        </View>

        <View style={[s.calloutBox, { borderLeftColor: C.gold, backgroundColor: C.goldBg }]}>
          <Text style={s.calloutTitle}>Speed to Market</Text>
          <Text style={s.calloutText}>
            Surety bonds are typically issued in 3–7 days compared to 2–4 weeks for Bank Guarantees. When tender deadlines are tight, this speed advantage can mean winning contracts that would otherwise be missed.
          </Text>
        </View>

        <CalloutBox title="Real-World Impact" variant="coral">
          <Text style={s.calloutText}>
            Consider a construction MSME winning a ₹2 crore government contract requiring a 15% performance guarantee (₹30 lakhs). With a BG at 50% margin, ₹15 lakhs gets locked in FD. With Surety Bonds, that ₹15 lakhs can instead purchase materials, hire labour, or fund bids on additional projects — effectively doubling business capacity.
          </Text>
        </CalloutBox>

        <PageFooter pageNumber={3} />
      </Page>

      {/* ═══════════════════════ PAGE 5: ANALYSIS PARAMETERS ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Analysis Parameters" />

        <Text style={s.subsectionTitle}>Your Input Details</Text>
        <View style={s.infoGrid}>
          <View style={s.infoItem}><Text style={s.infoLabel}>Company</Text><Text style={s.infoValue}>{companyName}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Industry</Text><Text style={s.infoValue}>{inputs.industry}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Guarantee Amount</Text><Text style={s.infoValue}>₹{fmt(inputs.guaranteeAmount)}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Tenure</Text><Text style={s.infoValue}>{inputs.tenureMonths} months</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Credit Rating</Text><Text style={s.infoValue}>{inputs.creditRating}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Banking Relationship</Text><Text style={s.infoValue}>{inputs.bankingRelationship}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>Bond Type</Text><Text style={s.infoValue}>{inputs.bondType}</Text></View>
          <View style={s.infoItem}><Text style={s.infoLabel}>BG Scenario</Text><Text style={s.infoValue}>{inputs.bgScenario}</Text></View>
        </View>

        {/* Methodology two-column */}
        <Text style={s.subsectionTitle}>Calculation Methodology</Text>
        <View style={s.twoCol}>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.periwinkle }]}>
              <Text style={s.colHeaderText}>Bank Guarantee</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Commission:</Text> 0.5–5% p.a. based on credit and security</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Margin:</Text> 20–100% of guarantee (RBI min 50%)</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Processing:</Text> ₹2,500–₹10,000</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Stamp Duty:</Text> 0.1–0.5% (state-dependent)</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>GST:</Text> 18% on commission + processing</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.periwinkle }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Opportunity Cost:</Text> 8–12% on blocked margin</Text></View>
            </View>
          </View>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.mint }]}>
              <Text style={s.colHeaderText}>Surety Bond</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Premium:</Text> 0.25–1.5% p.a. (IRDAI regulated)</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Collateral:</Text> Minimal to zero</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Processing:</Text> Lower fees, 3–7 days</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>Stamp Duty:</Text> Exempt (insurance product)</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>GST:</Text> 18% on lower base</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>•</Text><Text style={s.bulletText}><Text style={{ fontWeight: 'bold' }}>No margin lock:</Text> Capital stays available</Text></View>
            </View>
          </View>
        </View>

        <CalloutBox title="A Note on Precision" variant="navy">
          <Text style={[s.calloutText, { color: C.white }]}>
            This analysis uses industry-standard rates and assumptions based on FY 2024–25 market data. Actual costs vary by bank/insurer, financial profile, and market conditions. We recommend obtaining formal quotations from multiple providers.
          </Text>
        </CalloutBox>

        <PageFooter pageNumber={4} />
      </Page>

      {/* ═══════════════════════ PAGE 6: COST COMPARISON ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Detailed Cost Comparison" />

        {/* Comparison table */}
        <View style={s.table}>
          <View style={[s.tableRow, s.tableHeader]}>
            <View style={s.tableCell}><Text style={s.tableHeaderText}>Cost Component</Text></View>
            <View style={s.tableCell}><Text style={[s.tableHeaderText, { color: C.periwinkle }]}>Bank Guarantee</Text></View>
            <View style={s.tableCell}><Text style={[s.tableHeaderText, { color: C.mint }]}>Surety Bond</Text></View>
            <View style={s.tableCell}><Text style={[s.tableHeaderText, { color: C.coral }]}>Savings</Text></View>
          </View>

          {[
            ['Commission / Premium', results.bg.commission, results.sb.premium],
            ['Processing Fee', results.bg.processingFee, results.sb.processingFee],
            ['Stamp Duty', results.bg.stampDuty, 0],
            ['GST', results.bg.gst, results.sb.gst],
            ['Opportunity Cost', results.bg.opportunityCost, results.sb.opportunityCost],
            ...(results.bg.borrowingInterest ? [['Borrowing Interest', results.bg.borrowingInterest, 0]] : []),
          ].map((row, i) => (
            <View style={[s.tableRow, i % 2 === 1 ? s.tableAlt : {}]} key={i}>
              <View style={s.tableCellBold}><Text>{row[0] as string}</Text></View>
              <View style={s.tableCell}><Text>₹{fmt(row[1] as number)}</Text></View>
              <View style={s.tableCell}><Text>₹{fmt(row[2] as number)}</Text></View>
              <View style={s.tableCell}><Text style={{ color: C.mint }}>₹{fmt((row[1] as number) - (row[2] as number))}</Text></View>
            </View>
          ))}

          <View style={[s.tableRow, { backgroundColor: C.navy, borderBottomWidth: 0 }]}>
            <View style={s.tableCellBold}><Text style={{ color: C.white, fontWeight: 'bold' }}>Total Cost</Text></View>
            <View style={s.tableCell}><Text style={{ color: C.periwinkle, fontWeight: 'bold' }}>₹{fmt(results.bg.totalCost)}</Text></View>
            <View style={s.tableCell}><Text style={{ color: C.mint, fontWeight: 'bold' }}>₹{fmt(results.sb.totalCost)}</Text></View>
            <View style={s.tableCell}><Text style={{ color: C.gold, fontWeight: 'bold' }}>₹{fmt(savingsAbs)}</Text></View>
          </View>
        </View>

        {/* Three metric cards */}
        <View style={s.cardsRow}>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.mint }]} />
            <Text style={s.dataCardLabel}>Direct Cost Savings</Text>
            <Text style={[s.dataCardValue, { color: C.mint, fontSize: 18 }]}>₹{fmt(savingsAbs)}</Text>
            <Text style={s.dataCardSubtext}>{results.savingsPercentage.toFixed(1)}% {sbRecommended ? 'lower' : 'difference'}</Text>
          </View>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.periwinkle }]} />
            <Text style={s.dataCardLabel}>Working Capital Freed</Text>
            <Text style={[s.dataCardValue, { color: C.periwinkle, fontSize: 18 }]}>₹{fmt(results.workingCapitalFreed)}</Text>
            <Text style={s.dataCardSubtext}>Margin no longer locked</Text>
          </View>
          <View style={s.dataCard}>
            <View style={[s.dataCardTopBar, { backgroundColor: C.gold }]} />
            <Text style={s.dataCardLabel}>Total Financial Benefit</Text>
            <Text style={[s.dataCardValue, { color: C.gold, fontSize: 18 }]}>₹{fmt(savingsAbs + results.workingCapitalFreed)}</Text>
            <Text style={s.dataCardSubtext}>Savings + freed capital</Text>
          </View>
        </View>

        {/* Issuance time comparison */}
        <Text style={s.subsectionTitle}>Issuance Time Comparison</Text>
        <View style={s.barContainer}>
          <Text style={s.barLabel}>Bank Guarantee</Text>
          <View style={[s.barTrack, { backgroundColor: C.periwinkle, width: '100%' }]}>
            <Text style={s.barText}>{results.bgIssuanceTime} days</Text>
          </View>
        </View>
        <View style={s.barContainer}>
          <Text style={s.barLabel}>Surety Bond</Text>
          <View style={[s.barTrack, { backgroundColor: C.mint, width: `${Math.max(20, (results.sbIssuanceTime / results.bgIssuanceTime) * 100)}%` }]}>
            <Text style={s.barText}>{results.sbIssuanceTime} days</Text>
          </View>
        </View>

        <PageFooter pageNumber={5} />
      </Page>

      {/* ═══════════════════════ PAGE 7: RECOMMENDATION ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Our Recommendation" />

        {/* Hero recommendation block */}
        <View style={[s.calloutBox, {
          borderLeftWidth: 6,
          borderLeftColor: sbRecommended ? C.mint : C.periwinkle,
          backgroundColor: sbRecommended ? C.mintBg : C.periwinkleBg,
          padding: 20,
          marginBottom: 16
        }]}>
          <Text style={{ fontSize: 13, fontWeight: 'bold', color: C.navy, marginBottom: 8 }}>
            {sbRecommended
              ? '✓ We Recommend Surety Bonds for This Requirement'
              : '⚖ Bank Guarantee Is Marginally Cost-Effective Here'
            }
          </Text>
          <Text style={[s.dataCardValue, { color: sbRecommended ? C.mint : C.periwinkle, fontSize: 28, marginBottom: 8 }]}>
            ₹{fmt(savingsAbs)}
          </Text>
          <Text style={{ fontSize: 10, color: C.textDark, lineHeight: 1.6 }}>
            {sbRecommended
              ? `Your business can save ₹${fmt(results.savings)} by choosing a Surety Bond over a Bank Guarantee, while simultaneously freeing up ₹${fmt(results.workingCapitalFreed)} in working capital that would otherwise remain locked as margin money.`
              : `While the Bank Guarantee is ₹${fmt(savingsAbs)} less expensive for this specific requirement, the Surety Bond frees up ₹${fmt(results.workingCapitalFreed)} in working capital. For many businesses, the strategic value of this freed capital far exceeds the marginal cost difference.`
            }
          </Text>
        </View>

        {/* The Bigger Picture */}
        <Text style={s.sectionTitleAccent}>The Bigger Picture: Working Capital Strategy</Text>
        <View style={[s.sectionAccentBar, { backgroundColor: C.coral }]} />

        <View style={s.twoCol}>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.periwinkle }]}>
              <Text style={s.colHeaderText}>With Bank Guarantees Only</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.coral }]}>✗</Text><Text style={s.bulletText}>₹{fmt(results.bg.marginAmount)} locked as margin</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.coral }]}>✗</Text><Text style={s.bulletText}>Credit lines consumed by BG limits</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.coral }]}>✗</Text><Text style={s.bulletText}>Growth constrained by collateral availability</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.coral }]}>✗</Text><Text style={s.bulletText}>2–4 week delays on new guarantees</Text></View>
            </View>
          </View>
          <View style={s.col}>
            <View style={[s.colHeader, { backgroundColor: C.mint }]}>
              <Text style={s.colHeaderText}>With Surety Bonds in Your Portfolio</Text>
            </View>
            <View style={s.bulletList}>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>✓</Text><Text style={s.bulletText}>₹{fmt(results.workingCapitalFreed)} available for operations</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>✓</Text><Text style={s.bulletText}>Bank credit preserved for productive use</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>✓</Text><Text style={s.bulletText}>Take on multiple projects simultaneously</Text></View>
              <View style={s.bulletItem}><Text style={[s.bulletPoint, { color: C.mint }]}>✓</Text><Text style={s.bulletText}>3–7 day turnaround on new guarantees</Text></View>
            </View>
          </View>
        </View>

        {/* Action plan */}
        <CalloutBox title="Recommended Next Steps" variant="navy">
          {['Request formal quotations from 2–3 surety bond providers for comparison',
            'Share this report with your CA or financial advisor for a second opinion',
            'Explore axiTrust\'s advisory services to understand the full surety ecosystem',
            'Consider a portfolio approach: use surety bonds for new requirements while maintaining existing BGs',
          ].map((step, i) => (
            <View style={[s.bulletItem, { marginBottom: 6 }]} key={i}>
              <Text style={{ width: 18, fontSize: 9, fontWeight: 'bold', color: C.gold }}>{i + 1}.</Text>
              <Text style={[s.bulletText, { color: C.white }]}>{step}</Text>
            </View>
          ))}
        </CalloutBox>

        <PageFooter pageNumber={6} />
      </Page>

      {/* ═══════════════════════ PAGE 8: ABOUT AXITRUST ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="About axiTrust" />

        <View style={{ alignItems: 'center', marginVertical: 20 }}>
          <Image src="/axT_logo_coloured_variant_transparent_bg.png" style={{ width: 120, height: 120 }} />
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: C.navy, textAlign: 'center', marginTop: 10 }}>
            Trust Made Simple.
          </Text>
          <Text style={{ fontSize: 11, color: C.textGray, textAlign: 'center', marginBottom: 4 }}>
            Technology | Consulting
          </Text>
          <View style={{ width: 50, height: 3, backgroundColor: C.coral, marginVertical: 8 }} />
        </View>

        <Text style={[s.para, { textAlign: 'center' }]}>
          axiTrust is India's emerging advisory platform for surety bond discovery and working capital optimisation. We are a consulting and technology company — we help businesses understand, compare, and access surety bonds through licensed Indian insurers, so they can free up capital locked in bank guarantees and deploy it where it matters: on the job.
        </Text>

        {/* Three pillars */}
        <View style={s.cardsRow}>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.periwinkle }]} />
            <Text style={s.cardTitle}>Technology</Text>
            <Text style={s.cardText}>Our digital platform simplifies surety bond comparison, application processing, and documentation — making complex financial instruments accessible to every contractor.</Text>
          </View>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.mint }]} />
            <Text style={s.cardTitle}>Consulting</Text>
            <Text style={s.cardText}>Our advisory team helps businesses understand working capital implications, evaluate guarantee options, and build optimal surety strategies aligned with their growth plans.</Text>
          </View>
          <View style={s.card}>
            <View style={[s.cardAccentTop, { backgroundColor: C.coral }]} />
            <Text style={s.cardTitle}>Market Access</Text>
            <Text style={s.cardText}>We connect businesses with licensed Indian insurers, ensuring competitive pricing, faster processing, and reliable support throughout the bond lifecycle.</Text>
          </View>
        </View>

        {/* CTA */}
        <View style={[s.calloutBox, { borderLeftColor: C.mint, backgroundColor: C.mintBg, padding: 16, marginTop: 16 }]}>
          <Text style={[s.calloutTitle, { fontSize: 12 }]}>Ready to explore surety bonds for your business?</Text>
          <Text style={s.calloutText}>
            Visit axitrust.com or reach out to our advisory team. We'll help you understand the full landscape of surety bonds, evaluate your specific needs, and connect you with the right insurer partners.
          </Text>
        </View>

        <Text style={{ fontSize: 11, fontStyle: 'italic', color: C.textGray, textAlign: 'center', marginTop: 20 }}>
          Helping businesses discover and deploy surety bonds through technology and expert advisory.
        </Text>

        <PageFooter pageNumber={7} />
      </Page>

      {/* ═══════════════════════ PAGE 9: DISCLAIMERS ═══════════════════════ */}
      <Page size="A4" style={s.page}>
        <PageHeader title="Important Information" />

        {/* Tier 1: Prominent */}
        <View style={s.disclaimerTier1}>
          <Text style={{ fontSize: 11, fontWeight: 'bold', color: C.navy, marginBottom: 8 }}>About This Report</Text>
          <Text style={{ fontSize: 9, lineHeight: 1.7, color: C.textDark }}>
            This report is an educational comparison tool designed to help businesses understand the cost implications of Bank Guarantees versus Surety Bonds. axiTrust is a technology and consulting company that helps businesses discover and deploy surety bonds through licensed Indian insurers, leveraging our platform expertise and advisory capabilities.
          </Text>
          <Text style={{ fontSize: 9, lineHeight: 1.7, color: C.textDark, marginTop: 8 }}>
            Our role is to help businesses discover, understand, and navigate the surety bond ecosystem through our technology platform and advisory expertise. All estimates in this report are indicative and based on publicly available market data for FY 2024–25. Actual costs will be determined by your chosen bank or insurance provider based on your specific profile.
          </Text>
        </View>

        {/* Tier 2: Compact legal */}
        <Text style={s.disclaimerSectionTitle}>Confidentiality</Text>
        <Text style={s.disclaimerTier2}>
          This report has been prepared exclusively for {companyName} ({email}) and contains proprietary analysis. It should not be distributed, reproduced, or shared with third parties without prior written consent from axiTrust.
        </Text>

        <Text style={s.disclaimerSectionTitle}>Not Financial Advice</Text>
        <Text style={s.disclaimerTier2}>
          This report does not constitute financial, legal, tax, or professional advice. Estimates are indicative and may differ from actual quotations. Consult qualified financial advisors, chartered accountants, or legal professionals before making financial decisions. axiTrust assumes no liability for decisions made based on this analysis.
        </Text>

        <Text style={s.disclaimerSectionTitle}>Regulatory Framework</Text>
        <Text style={s.disclaimerTier2}>
          Surety bonds in India are regulated by the Insurance Regulatory and Development Authority of India (IRDAI). Bank Guarantee norms are governed by RBI guidelines. Both regulatory frameworks are subject to change. Rates and terms referenced in this report are based on regulations in effect as of FY 2024–25.
        </Text>

        <Text style={s.disclaimerSectionTitle}>Limitation of Liability</Text>
        <Text style={s.disclaimerTier2}>
          axiTrust provides this report on an "as-is" basis without warranties of any kind, express or implied. While we strive for accuracy, we do not guarantee the completeness, reliability, or currentness of any information contained herein. axiTrust, its directors, employees, and affiliates shall not be liable for any losses, damages, or claims arising from the use of this report.
        </Text>

        <Text style={s.disclaimerSectionTitle}>Intellectual Property</Text>
        <Text style={s.disclaimerTier2}>
          The methodology, analysis framework, and presentation format of this report are proprietary to axiTrust. The axiTrust name, logo, and associated branding are trademarks of axiTrust. © {new Date().getFullYear()} axiTrust. All rights reserved.
        </Text>

        {/* Bottom branding */}
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Image src="/axT_logo_black_variant_transparent_bg.png" style={{ width: 80, height: 80 }} />
          <Text style={{ fontSize: 8, color: C.textGray, marginTop: 4 }}>
            Report generated on {currentDate} for {companyName}
          </Text>
        </View>

        <View style={[s.triColorBar, { bottom: 0 }]}>
          <View style={[s.triColorSegment, { backgroundColor: C.coral }]} />
          <View style={[s.triColorSegment, { backgroundColor: C.periwinkle }]} />
          <View style={[s.triColorSegment, { backgroundColor: C.mint }]} />
        </View>

        <PageFooter pageNumber={8} />
      </Page>
    </Document>
  )
}
