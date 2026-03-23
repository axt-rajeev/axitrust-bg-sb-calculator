import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { OnboardingDialog } from '@/components/OnboardingDialog'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomePage } from '@/pages/HomePage'
import { HelpPage } from '@/pages/HelpPage'
import { AdminPage } from '@/pages/AdminPage'
import { AdminConfigProvider } from '@/config/AdminConfigContext'

function App() {
  return (
    <AdminConfigProvider>
      <Router>
        <TooltipProvider>
          <OnboardingDialog />
          <div className="min-h-screen bg-background">
            <Routes>
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/help" element={<><Header /><HelpPage /><Footer /></>} />
              <Route path="*" element={<><Header /><HomePage /><Footer /></>} />
            </Routes>
            <Toaster position="top-center" richColors />
          </div>
        </TooltipProvider>
      </Router>
    </AdminConfigProvider>
  )
}

export default App
