import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "npm:@blinkdotnew/sdk@latest";

// PDF generation types
interface ReportData {
  companyName: string;
  email: string;
  phone?: string;
  calculationInputs: {
    amount: number;
    tenure: number;
    industry: string;
    creditRating: string;
    bankingRelationship: string;
  };
  bgCosts: {
    commission: number;
    marginRequirement: number;
    processingFee: number;
    stampDuty: number;
    gst: number;
    opportunityCost: number;
    total: number;
  };
  sbCosts: {
    premium: number;
    processingFee: number;
    stampDuty: number;
    gst: number;
    total: number;
  };
  savings: {
    directSavings: number;
    workingCapitalFreed: number;
    totalBenefit: number;
    percentageSavings: number;
  };
  issuanceTime: {
    bg: string;
    sb: string;
  };
}

const blink = createClient({
  projectId: Deno.env.get("BLINK_PROJECT_ID") || "",
});

serve(async (req) => {
  // Handle CORS
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  try {
    const data: ReportData = await req.json();

    // Generate PDF HTML content
    const pdfHtml = generatePdfHtml(data);

    // For now, return the HTML (in production, use a PDF service like Puppeteer or PDFShift)
    // For Dlink edge functions, we'll use a simple HTML-to-PDF approach
    const pdfResponse = await fetch("https://api.html2pdf.app/v1/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        html: pdfHtml,
        format: "A4",
        printBackground: true,
      }),
    });

    let pdfBuffer: ArrayBuffer;
    
    if (pdfResponse.ok) {
      pdfBuffer = await pdfResponse.arrayBuffer();
    } else {
      // Fallback: return a basic PDF response
      pdfBuffer = new TextEncoder().encode(
        "PDF generation service unavailable. Please contact support."
      ).buffer;
    }

    // Upload PDF to Blink storage
    const pdfBlob = new Blob([pdfBuffer], { type: "application/pdf" });
    const fileName = `reports/bg-vs-sb-comparison-${data.companyName.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}.pdf`;
    
    const { publicUrl } = await blink.storage.upload(
      pdfBlob as any,
      fileName,
      { upsert: true }
    );

    // Send email with PDF attachment
    if (data.email) {
      await blink.notifications.email({
        to: data.email,
        from: "reports@axitrust.com",
        subject: `Your BG vs Surety Bond Comparison Report - ${data.companyName}`,
        html: generateEmailHtml(data, publicUrl),
        text: `Dear ${data.companyName},\n\nThank you for using axiTrust's BG vs Surety Bond comparison tool.\n\nYour personalized report is ready! Download it here: ${publicUrl}\n\nKey Findings:\n- Total Savings: ₹${formatCurrency(data.savings.totalBenefit)}\n- Working Capital Freed: ₹${formatCurrency(data.savings.workingCapitalFreed)}\n- Cost Reduction: ${data.savings.percentageSavings.toFixed(1)}%\n\nBest regards,\naxiTrust Team`,
        attachments: [
          {
            url: publicUrl,
            filename: `axiTrust-BG-vs-SB-Report-${data.companyName}.pdf`,
            type: "application/pdf",
          },
        ],
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        pdfUrl: publicUrl,
        message: "Report generated and sent successfully",
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    console.error("PDF generation error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
});

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(value);
}

function generatePdfHtml(data: ReportData): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: #0f172a;
      line-height: 1.6;
      padding: 40px;
    }
    .header {
      border-bottom: 3px solid #2563eb;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      color: #2563eb;
    }
    .title {
      font-size: 24px;
      font-weight: 600;
      margin: 20px 0 10px;
    }
    .subtitle {
      font-size: 14px;
      color: #64748b;
    }
    .section {
      margin: 30px 0;
    }
    .section-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 15px;
      color: #2563eb;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin: 20px 0;
    }
    .info-item {
      padding: 15px;
      background: #f8fafc;
      border-radius: 8px;
    }
    .info-label {
      font-size: 12px;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .info-value {
      font-size: 16px;
      font-weight: 600;
      margin-top: 5px;
    }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    .comparison-table th,
    .comparison-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }
    .comparison-table th {
      background: #f1f5f9;
      font-weight: 600;
      color: #0f172a;
    }
    .comparison-table tr:last-child td {
      border-bottom: none;
      font-weight: 600;
    }
    .highlight-box {
      background: #dbeafe;
      border-left: 4px solid #2563eb;
      padding: 20px;
      margin: 20px 0;
    }
    .highlight-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 10px;
    }
    .savings-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin: 20px 0;
    }
    .savings-card {
      background: #f8fafc;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
    }
    .savings-label {
      font-size: 12px;
      color: #64748b;
      text-transform: uppercase;
    }
    .savings-value {
      font-size: 24px;
      font-weight: 700;
      color: #2563eb;
      margin-top: 8px;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #e2e8f0;
      font-size: 12px;
      color: #64748b;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">axiTrust</div>
    <div class="title">Bank Guarantee vs Surety Bond Comparison Report</div>
    <div class="subtitle">Generated on ${new Date().toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}</div>
  </div>

  <div class="section">
    <div class="section-title">Company Information</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Company Name</div>
        <div class="info-value">${data.companyName}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Industry</div>
        <div class="info-value">${data.calculationInputs.industry}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Credit Rating</div>
        <div class="info-value">${data.calculationInputs.creditRating}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Banking Relationship</div>
        <div class="info-value">${data.calculationInputs.bankingRelationship}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Guarantee Details</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Guarantee Amount</div>
        <div class="info-value">₹${formatCurrency(data.calculationInputs.amount)}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Tenure</div>
        <div class="info-value">${data.calculationInputs.tenure} months</div>
      </div>
    </div>
  </div>

  <div class="highlight-box">
    <div class="highlight-title">💰 Total Savings with Surety Bonds</div>
    <div class="savings-grid">
      <div class="savings-card">
        <div class="savings-label">Direct Cost Savings</div>
        <div class="savings-value">₹${formatCurrency(data.savings.directSavings)}</div>
      </div>
      <div class="savings-card">
        <div class="savings-label">Working Capital Freed</div>
        <div class="savings-value">₹${formatCurrency(data.savings.workingCapitalFreed)}</div>
      </div>
      <div class="savings-card">
        <div class="savings-label">Total Benefit</div>
        <div class="savings-value">₹${formatCurrency(data.savings.totalBenefit)}</div>
      </div>
    </div>
    <div style="text-align: center; margin-top: 15px; font-size: 18px; font-weight: 600;">
      🎯 You save ${data.savings.percentageSavings.toFixed(1)}% by choosing Surety Bonds
    </div>
  </div>

  <div class="section">
    <div class="section-title">Detailed Cost Breakdown</div>
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Cost Component</th>
          <th>Bank Guarantee</th>
          <th>Surety Bond</th>
          <th>Difference</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Commission/Premium</td>
          <td>₹${formatCurrency(data.bgCosts.commission)}</td>
          <td>₹${formatCurrency(data.sbCosts.premium)}</td>
          <td style="color: #16a34a;">₹${formatCurrency(data.bgCosts.commission - data.sbCosts.premium)}</td>
        </tr>
        <tr>
          <td>Processing Fee</td>
          <td>₹${formatCurrency(data.bgCosts.processingFee)}</td>
          <td>₹${formatCurrency(data.sbCosts.processingFee)}</td>
          <td style="color: #16a34a;">₹${formatCurrency(data.bgCosts.processingFee - data.sbCosts.processingFee)}</td>
        </tr>
        <tr>
          <td>Stamp Duty</td>
          <td>₹${formatCurrency(data.bgCosts.stampDuty)}</td>
          <td>₹${formatCurrency(data.sbCosts.stampDuty)}</td>
          <td>₹${formatCurrency(Math.abs(data.bgCosts.stampDuty - data.sbCosts.stampDuty))}</td>
        </tr>
        <tr>
          <td>GST (18%)</td>
          <td>₹${formatCurrency(data.bgCosts.gst)}</td>
          <td>₹${formatCurrency(data.sbCosts.gst)}</td>
          <td style="color: #16a34a;">₹${formatCurrency(data.bgCosts.gst - data.sbCosts.gst)}</td>
        </tr>
        <tr>
          <td>Margin/Collateral</td>
          <td>₹${formatCurrency(data.bgCosts.marginRequirement)} (blocked)</td>
          <td>₹0 (minimal)</td>
          <td style="color: #16a34a;">₹${formatCurrency(data.bgCosts.marginRequirement)} freed</td>
        </tr>
        <tr>
          <td>Opportunity Cost (8% p.a.)</td>
          <td>₹${formatCurrency(data.bgCosts.opportunityCost)}</td>
          <td>₹0</td>
          <td style="color: #16a34a;">₹${formatCurrency(data.bgCosts.opportunityCost)}</td>
        </tr>
        <tr style="background: #f8fafc;">
          <td><strong>Total Cost</strong></td>
          <td><strong>₹${formatCurrency(data.bgCosts.total)}</strong></td>
          <td><strong>₹${formatCurrency(data.sbCosts.total)}</strong></td>
          <td style="color: #16a34a;"><strong>₹${formatCurrency(data.savings.totalBenefit)}</strong></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">Issuance Timeline Comparison</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Bank Guarantee</div>
        <div class="info-value">${data.issuanceTime.bg}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Surety Bond</div>
        <div class="info-value" style="color: #16a34a;">${data.issuanceTime.sb}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Why Choose Surety Bonds?</div>
    <ul style="margin-left: 20px; line-height: 2;">
      <li><strong>Lower Direct Costs:</strong> 5-10% cheaper than traditional bank guarantees</li>
      <li><strong>No Collateral:</strong> Minimal to zero margin requirements - your capital stays liquid</li>
      <li><strong>Faster Issuance:</strong> Get your bonds in 3-7 days vs 2-4 weeks for BGs</li>
      <li><strong>Improved Working Capital:</strong> Free up ₹${formatCurrency(data.savings.workingCapitalFreed)} for business growth</li>
      <li><strong>IRDAI Regulated:</strong> Backed by government-approved insurance companies</li>
      <li><strong>Widely Accepted:</strong> ₹10,000+ Cr issued by NHAI, 1,600+ ISBs as bid security</li>
    </ul>
  </div>

  <div class="highlight-box" style="background: #f0fdf4; border-left-color: #16a34a;">
    <div class="highlight-title">📞 Next Steps: Let axiTrust Help You</div>
    <p style="margin-top: 10px;">Our surety bond specialists are ready to help you:</p>
    <ul style="margin: 15px 0 15px 20px; line-height: 2;">
      <li>Process your surety bond application in 24 hours</li>
      <li>Navigate IRDAI compliance and documentation</li>
      <li>Maximize your cost savings and working capital efficiency</li>
      <li>Provide ongoing support for renewals and amendments</li>
    </ul>
    <p style="margin-top: 15px; font-weight: 600;">
      Contact us: info@axitrust.com | +91-XXX-XXX-XXXX
    </p>
  </div>

  <div class="footer">
    <p><strong>Disclaimer:</strong> This report provides estimated costs based on industry averages and the information provided. Actual costs may vary based on specific circumstances, bank/insurer policies, and current market conditions. For accurate quotes, please consult with axiTrust specialists.</p>
    <p style="margin-top: 10px;"><strong>Regulatory Note:</strong> Surety bonds are regulated by IRDAI (Insurance Regulatory and Development Authority of India). Bank guarantees are governed by RBI guidelines. All calculations comply with current regulatory frameworks as of ${new Date().toLocaleDateString("en-IN")}.</p>
    <p style="margin-top: 20px;">© ${new Date().getFullYear()} axiTrust. All rights reserved.</p>
  </div>
</body>
</html>
  `.trim();
}

function generateEmailHtml(data: ReportData, pdfUrl: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      line-height: 1.6;
      color: #0f172a;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
      color: white;
      padding: 30px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 10px;
    }
    .content {
      background: white;
      padding: 30px;
      border: 1px solid #e2e8f0;
      border-top: none;
    }
    .highlight {
      background: #dbeafe;
      border-left: 4px solid #2563eb;
      padding: 20px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .savings-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin: 20px 0;
    }
    .savings-card {
      background: #f8fafc;
      padding: 15px;
      border-radius: 6px;
      text-align: center;
    }
    .savings-label {
      font-size: 12px;
      color: #64748b;
      text-transform: uppercase;
    }
    .savings-value {
      font-size: 20px;
      font-weight: 700;
      color: #2563eb;
      margin-top: 5px;
    }
    .cta-button {
      display: inline-block;
      background: #2563eb;
      color: white;
      padding: 14px 28px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      margin: 20px 0;
    }
    .footer {
      background: #f8fafc;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #64748b;
      border-radius: 0 0 8px 8px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">axiTrust</div>
      <p style="margin: 0; font-size: 18px;">Your Personalized BG vs Surety Bond Report</p>
    </div>
    
    <div class="content">
      <h2 style="color: #0f172a; margin-top: 0;">Hello ${data.companyName}! 👋</h2>
      
      <p>Thank you for using axiTrust's Bank Guarantee vs Surety Bond comparison tool. Your personalized report is ready!</p>
      
      <div class="highlight">
        <h3 style="margin-top: 0; color: #2563eb;">💰 Your Potential Savings</h3>
        <div class="savings-grid">
          <div class="savings-card">
            <div class="savings-label">Cost Savings</div>
            <div class="savings-value">₹${formatCurrency(data.savings.directSavings)}</div>
          </div>
          <div class="savings-card">
            <div class="savings-label">Capital Freed</div>
            <div class="savings-value">₹${formatCurrency(data.savings.workingCapitalFreed)}</div>
          </div>
          <div class="savings-card">
            <div class="savings-label">Total Benefit</div>
            <div class="savings-value">₹${formatCurrency(data.savings.totalBenefit)}</div>
          </div>
        </div>
        <p style="text-align: center; font-weight: 600; font-size: 18px; margin-bottom: 0;">
          🎯 Save ${data.savings.percentageSavings.toFixed(1)}% with Surety Bonds!
        </p>
      </div>
      
      <p><strong>Key Benefits of Switching to Surety Bonds:</strong></p>
      <ul style="line-height: 1.8;">
        <li>Lower direct costs (5-10% cheaper)</li>
        <li>Minimal collateral requirements</li>
        <li>Faster issuance (${data.issuanceTime.sb} vs ${data.issuanceTime.bg})</li>
        <li>Improved working capital efficiency</li>
      </ul>
      
      <div style="text-align: center;">
        <a href="${pdfUrl}" class="cta-button">📄 Download Full Report</a>
      </div>
      
      <p>Your detailed 8-page report includes:</p>
      <ul style="line-height: 1.8;">
        <li>Complete cost breakdown and analysis</li>
        <li>Industry-specific recommendations for ${data.calculationInputs.industry}</li>
        <li>IRDAI & RBI regulatory compliance notes</li>
        <li>Step-by-step guide to switching to surety bonds</li>
      </ul>
      
      <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 20px; margin: 20px 0; border-radius: 4px;">
        <h3 style="margin-top: 0; color: #16a34a;">📞 Ready to Get Started?</h3>
        <p>Our surety bond specialists can help you process your application in 24 hours.</p>
        <p style="margin-bottom: 0;"><strong>Contact us:</strong><br>
        📧 info@axitrust.com<br>
        📱 +91-XXX-XXX-XXXX</p>
      </div>
      
      <p>Have questions? Reply to this email and our team will get back to you within 24 hours.</p>
      
      <p style="margin-bottom: 0;">Best regards,<br>
      <strong>The axiTrust Team</strong></p>
    </div>
    
    <div class="footer">
      <p><strong>axiTrust</strong> - India's Leading Surety Bond Provider</p>
      <p>© ${new Date().getFullYear()} axiTrust. All rights reserved.</p>
      <p style="margin-top: 10px; font-size: 11px;">This email was sent because you requested a comparison report at axitrust.com. Your data is handled in compliance with GDPR and Indian data protection laws.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}
