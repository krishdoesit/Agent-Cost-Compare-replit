import { motion } from "framer-motion";
import ROICalculator from "@/components/ROICalculator";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box, Check } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20">
      
      {/* HEADER / HERO */}
      <header className="bg-white border-b border-border sticky top-0 z-50 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5">
              <Box className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">PackFlow AI</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Features</a>
            <a href="#" className="text-primary font-semibold">ROI Calculator</a>
            <a href="#" className="hover:text-primary transition-colors">Integrations</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
          </nav>
          <Button>Book Demo</Button>
        </div>
      </header>

      <main className="pb-24">
        {/* HERO SECTION */}
        <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              Live Calculator
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Stop Overpaying for <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Manual Data Entry</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Calculate exactly how much your manual packing slip process costs your business annually, and discover the immediate impact of AI automation.
            </p>
          </motion.div>
        </section>

        {/* CALCULATOR SECTION */}
        <section className="px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <ROICalculator />
          </motion.div>
        </section>

        {/* TRUST SIGNALS */}
        <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 pt-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Trusted by modern logistics teams</h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Placeholders for logos - purely decorative */}
               <div className="text-xl font-bold font-display">Acme Corp</div>
               <div className="text-xl font-bold font-display">GlobalShip</div>
               <div className="text-xl font-bold font-display">FastTrack</div>
               <div className="text-xl font-bold font-display">LogistiCo</div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[length:64px_64px] opacity-10"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to realize these savings?</h2>
              <p className="text-blue-100 text-lg mb-8">
                Join 500+ companies automating their packing slip workflows. Set up takes less than 30 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="h-12 px-8 text-base font-bold shadow-lg shadow-black/20">
                  Start Free Trial
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base font-bold bg-transparent border-white text-white hover:bg-white/10">
                  Schedule Demo <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              <p className="mt-6 text-sm text-blue-200 flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> No credit card required
                <span className="mx-2 opacity-50">•</span>
                <Check className="w-4 h-4" /> 14-day free trial
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-border py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 PackFlow AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
