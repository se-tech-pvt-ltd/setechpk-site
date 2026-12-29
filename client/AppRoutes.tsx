import { Routes, Route, Navigate } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Layout } from "@/components/Layout";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import SetCrm from "@/pages/products/SetCrm";
import SetAi from "@/pages/products/SetAi";
import Cxb from "@/pages/products/Cxb";
import BankingCrm from "@/pages/solutions/BankingCrm";
import SetCrmCompare from "@/pages/compare/SetCrmCompare";
import Integrations from "@/pages/Integrations";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import NotFound from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/set-crm" element={<SetCrm />} />
            <Route path="/products/set-ai" element={<SetAi />} />
            <Route path="/products/cxb" element={<Cxb />} />
            <Route path="/solutions/banking-crm" element={<BankingCrm />} />
            <Route path="/compare/setcrm-vs-generic-crm" element={<SetCrmCompare />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/terms" element={<TermsOfService />} />

            {/* Legacy agency URLs redirected cleanly to product pages */}
            <Route path="/services" element={<Navigate to="/products" replace />} />
            <Route path="/projects" element={<Navigate to="/products" replace />} />
            <Route path="/projects/fresh-basket" element={<Navigate to="/products" replace />} />
            <Route path="/projects/applynext-crm" element={<Navigate to="/products/set-crm" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </TooltipProvider>
    </ErrorBoundary>
  );
}
