import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Building2, Phone, CheckCircle2, FileText, Download, Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import type { CalculatorInputs, ComparisonResults, LeadData } from '@/types/calculator'
import { blink } from '@/blink/client'
import { toast } from 'sonner'
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer'
import { ReportDocument } from './ReportDocument'

const leadFormSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  consent: z.boolean().refine(val => val === true, 'Please accept the terms')
})

interface LeadCaptureDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  inputs: CalculatorInputs
  results: ComparisonResults
}

export function LeadCaptureDialog({ open, onOpenChange, inputs, results }: LeadCaptureDialogProps) {
  const [step, setStep] = useState<'form' | 'preview'>('form')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [leadFormData, setLeadFormData] = useState<{
    companyName: string
    email: string
    phone: string
  } | null>(null)

  const form = useForm({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      companyName: '',
      email: '',
      phone: '',
      consent: false
    }
  })

  const onSubmit = async (data: z.infer<typeof leadFormSchema>) => {
    setIsSubmitting(true)
    
    try {
      // Get current user or create anonymous session
      let userId = 'anonymous'
      try {
        const user = await blink.auth.me()
        userId = user.id
      } catch {
        userId = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      }

      // Save lead to database
      const leadData: LeadData = {
        companyName: data.companyName,
        email: data.email,
        phone: data.phone,
        calculatorInputs: inputs,
        comparisonResults: results,
        createdAt: new Date().toISOString(),
        userId
      }

      await blink.db.leads.create(leadData)

      // Track conversion event
      blink.analytics.log('lead_captured', {
        lead_type: 'calculator',
        company_name: data.companyName,
        guarantee_amount: inputs.guaranteeAmount,
        savings_amount: results.savings
      })

      // Track report preview event
      blink.analytics.log('report_preview_ready', {
        company_name: data.companyName,
        guarantee_amount: inputs.guaranteeAmount
      })

      // Store form data and show PDF preview
      setLeadFormData(data)
      toast.success('Lead captured! Generating your report...')
      setStep('preview')
    } catch (error) {
      console.error('Failed to submit lead:', error)
      toast.error('Failed to submit. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={step === 'preview' ? 'sm:max-w-5xl max-h-[90vh]' : 'sm:max-w-md'}>
        <AnimatePresence mode="wait">
          {step === 'form' ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Get Your Detailed PDF Report
                </DialogTitle>
                <DialogDescription>
                  Enter your details to receive a comprehensive 8-10 page analysis with actionable insights
                </DialogDescription>
              </DialogHeader>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Building2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Your Company Pvt Ltd" {...field} className="pl-10" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Business Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input type="email" placeholder="you@company.com" {...field} className="pl-10" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="+91 98765 43210" {...field} className="pl-10" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-normal">
                            I agree to receive the PDF report and product updates from axiTrust
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'Processing...' : 'Get PDF Report'}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    🔒 Your data is secure. We respect your privacy and never share information with third parties.
                  </p>
                </form>
              </Form>
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full"
            >
              <DialogHeader className="mb-4">
                <DialogTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Your Report is Ready!
                </DialogTitle>
                <DialogDescription>
                  Preview your detailed comparison report below and download when ready
                </DialogDescription>
              </DialogHeader>

              {leadFormData && (
                <>
                  <div className="flex gap-3 mb-4">
                    <PDFDownloadLink
                      document={
                        <ReportDocument
                          companyName={leadFormData.companyName}
                          email={leadFormData.email}
                          phone={leadFormData.phone}
                          inputs={inputs}
                          results={results}
                        />
                      }
                      fileName={`axiTrust-BG-vs-SB-Report-${leadFormData.companyName.replace(/\s+/g, '-')}.pdf`}
                    >
                      {({ loading }) => (
                        <Button className="flex-1" disabled={loading}>
                          {loading ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Preparing...
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4 mr-2" />
                              Download PDF
                            </>
                          )}
                        </Button>
                      )}
                    </PDFDownloadLink>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                      Close
                    </Button>
                  </div>

                  <div className="border rounded-lg overflow-hidden" style={{ height: '600px' }}>
                    <PDFViewer width="100%" height="100%" showToolbar={false}>
                      <ReportDocument
                        companyName={leadFormData.companyName}
                        email={leadFormData.email}
                        phone={leadFormData.phone}
                        inputs={inputs}
                        results={results}
                      />
                    </PDFViewer>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
