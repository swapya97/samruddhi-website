import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, ArrowRight, ShieldCheck, Ruler, 
  HelpCircle, Sparkles, Scale, Download, MessageSquare 
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import SEOHead from '../components/SEOHead';
import { businessConfig } from '../data/businessInfo';

export default function Products({ onOpenQuote }) {
  const [selectedProduct, setSelectedProduct] = useState(businessConfig.products[0]);

  return (
    <div className="overflow-hidden">
      <SEOHead
        path="/products"
        title="Fly Ash Bricks Sizes & Specifications | Chandrapur District"
        description="Explore 9x4x3 modular and 9x6x3 commercial load-bearing Fly Ash Bricks manufactured at MIDC Chandrapur for construction sites across Chandrapur District."
        keywords="9x4x3 Fly Ash Bricks Chandrapur, 9x6x3 Jumbo Fly Ash Bricks Chandrapur District, Fly Ash Brick Price Chandrapur"
      />
      {/* 1. HERO */}
      <PageHero
        kicker="Product Catalog"
        title="Fly Ash Bricks Range in Chandrapur"
        subtitle="Precision-formed, hydraulically compacted Fly Ash Bricks designed for superior load-bearing strength, sharp corners, and economical masonry construction."
        breadcrumb={[{ label: 'Products' }]}
        highlightWord="Fly Ash Bricks"
        bgImage="/images/village-bricks-closeup.jpg"
      />

      {/* 2. PRODUCT SHOWCASE & CONFIGURATOR */}
      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Structural Masonry"
            title="Engineered Brick Variations"
            subtitle="Explore our machine-moulded brick profiles designed for multi-storey residential frames, commercial partitions, and heavy-duty perimeter walls."
          />

          <div className="space-y-6">
            {businessConfig.products.map((prod) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${
                  prod.featured 
                    ? 'border-brand-gold/60 shadow-premium bg-gradient-to-r from-white to-brand-goldTint/30' 
                    : 'border-brand-line shadow-card bg-white'
                }`}
              >
                {/* Left: Wide Image Panel */}
                <div className="relative lg:col-span-4 h-56 lg:h-auto min-h-[230px] overflow-hidden bg-brand-navyDeep">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navyDeep/50 via-transparent to-brand-navyDeep/25 pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-navyDeep/90 text-brand-gold font-mono text-xs font-bold backdrop-blur-sm border border-brand-gold/40">
                    {prod.sizeInches}
                  </div>
                  {prod.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-brand-gold text-brand-navy font-bold text-xs shadow">
                      Popular Choice
                    </div>
                  )}
                </div>

                {/* Right: Wide Content Panel */}
                <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded bg-brand-goldTint text-brand-goldInk text-[11px] font-mono uppercase tracking-widest font-bold border border-brand-gold/25">
                        {prod.sizeMm}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-brand-navy font-display mb-1.5">
                      {prod.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-text leading-relaxed font-light">
                      {prod.bestFor}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                    {/* Technical Specification Matrix */}
                    <div className="space-y-1.5 p-3.5 rounded-xl bg-brand-goldTint/40 border border-brand-gold/25 text-xs font-mono">
                      <div className="flex justify-between gap-2 py-1 border-b border-brand-gold/15">
                        <span className="text-brand-muted">Compressive:</span>
                        <span className="font-bold text-brand-navy text-right">{prod.compressiveStrength}</span>
                      </div>
                      <div className="flex justify-between gap-2 py-1 border-b border-brand-gold/15">
                        <span className="text-brand-muted">Water Absorption:</span>
                        <span className="font-bold text-brand-navy text-right">{prod.waterAbsorption}</span>
                      </div>
                      <div className="flex justify-between gap-2 py-1 border-b border-brand-gold/15">
                        <span className="text-brand-muted">Density:</span>
                        <span className="font-bold text-brand-navy text-right">{prod.density}</span>
                      </div>
                      <div className="flex justify-between gap-2 py-1">
                        <span className="text-brand-muted">Color Tone:</span>
                        <span className="font-bold text-brand-navy text-right">{prod.color}</span>
                      </div>
                    </div>

                    {/* Key Advantages + CTA */}
                    <div className="flex flex-col justify-between h-full gap-4">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                          Key Technical Strengths:
                        </h4>
                        <ul className="space-y-1.5">
                          {prod.advantages.map((adv, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2 text-xs text-brand-text">
                              <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        <button
                          onClick={onOpenQuote}
                          className="px-6 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
                        >
                          <span>Request Quotation</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <p className="text-[11px] text-brand-muted">
                          *Batch delivery pricing varies by transit distance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPARISON TABLE: FLY ASH BRICKS VS TRADITIONAL CLAY BRICKS */}
      <section className="py-20 bg-brand-lightBg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Performance Analysis"
            title="Fly Ash Bricks vs. Traditional Clay Bricks"
            subtitle="Understand the structural, financial, and environmental superiority of machine-moulded fly ash bricks."
          />

          <div className="bg-white rounded-3xl border border-brand-line shadow-premium overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-navyDeep text-white text-xs font-mono uppercase tracking-wider border-b-2 border-brand-gold">
                    <th className="p-5 sm:p-6 w-1/4 text-slate-300">Engineering Parameter</th>
                    <th className="p-5 sm:p-6 bg-brand-navyCard text-white border-x border-brand-gold/30">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-brand-gold font-bold">Samruddhi Fly Ash Bricks</span>
                        <span className="px-2 py-0.5 rounded-full bg-brand-gold text-brand-navy text-[10px] font-bold">
                          Recommended
                        </span>
                      </div>
                    </th>
                    <th className="p-5 sm:p-6 text-slate-400">
                      Conventional Kiln Clay Bricks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-line text-xs sm:text-sm">
                  {businessConfig.comparisonData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-brand-lightBg/80 transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-brand-navy font-display bg-brand-lightBg/50">
                        {row.parameter}
                      </td>
                      <td className="p-4 sm:p-5 bg-brand-goldTint/45 border-x border-brand-gold/20 font-medium text-brand-navy">
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-brand-gold text-brand-navy flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                            <CheckCircle className="w-3.5 h-3.5" />
                          </span>
                          <span>{row.flyAsh}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-brand-muted">
                        <div className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-[11px] font-bold">
                            —
                          </span>
                          <span>{row.clayBrick}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 bg-brand-navyDeep text-slate-300 text-xs font-mono flex flex-col sm:flex-row items-center justify-between gap-3">
              <span>*Standard comparative benchmarks based on IS:12894 and common site observations.</span>
              <button
                onClick={onOpenQuote}
                className="px-5 py-2 rounded-xl bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
              >
                Estimate Cost Savings
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONFIGURABLE SPECIFICATIONS & PACKAGING DISCLAIMER */}
      <section className="py-16 bg-white border-t border-brand-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-brand-goldTint/60 border border-brand-gold/40 flex flex-col sm:flex-row items-start gap-5">
            <ShieldCheck className="w-8 h-8 text-brand-gold flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-brand-navy font-display">
                Configurable Technical Parameters & Batch Testing Notice
              </h4>
              <p className="text-xs sm:text-sm text-brand-text leading-relaxed font-light">
                Product dimensions, weights, and load-bearing classes presented herein are subject to formal batch inspection test certificates provided upon dispatch. As an industrial manufacturer with a planned production capacity of <strong>30,000 bricks per day</strong>, customized strength recipes and dimensional orders can be configured for large commercial and infrastructure developments.
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-goldInk hover:text-brand-navy font-mono uppercase tracking-wider"
                >
                  <span>Request Custom Specification Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}