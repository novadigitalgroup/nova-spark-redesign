import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import { shouldRenderVeyroSite } from "@/lib/veyroHost";
import Index from "./pages/Index";
import Work from "./pages/Work";
import Services from "./pages/Services";
import Why from "./pages/Why";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import DienstenDetail from "./pages/DienstenDetail";
import Legal from "./pages/Legal";
import Privacy from "./pages/Privacy";
import FAQ from "./pages/FAQ";
import ThankYou from "./pages/ThankYou";
import Landing from "./pages/Landing";
import NotFound from "./pages/NotFound";
import VeyroHome from "./pages/veyro/VeyroHome";

const queryClient = new QueryClient();

function CodevioApp() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/work" element={<Work />} />
        <Route path="/services" element={<Services />} />
        <Route path="/why" element={<Why />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/juridisch" element={<Legal />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/bedankt" element={<ThankYou />} />
        <Route path="/websites-voor-kmo" element={<Landing />} />
        <Route path="/webdesign-oost-vlaanderen" element={<Landing />} />
        <Route path="/diensten/:id" element={<DienstenDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function VeyroApp() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<VeyroHome />} />
        <Route path="/veyro" element={<VeyroHome />} />
        <Route path="/veyro/*" element={<VeyroHome />} />
        <Route path="*" element={<VeyroHome />} />
      </Routes>
    </>
  );
}

const App = () => {
  const isVeyro = shouldRenderVeyroSite();
  if (isVeyro) return <ThemeProvider><LanguageProvider promptOnFirstVisit={false}><BrowserRouter><VeyroApp /></BrowserRouter></LanguageProvider></ThemeProvider>;

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <CodevioApp />
            </BrowserRouter>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
