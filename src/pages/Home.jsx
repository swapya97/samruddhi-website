import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, Factory, Award, CheckCircle,
  Ruler, Gauge, Droplet, Truck, Layers, Phone, Building2
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { businessConfig } from '../data/businessInfo';

export default function Home({ onOpenQuote }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const productCards = [
    {
      id: 'standard-9-4',
      category: 'modular',
      tag: '9" × 4" × 3" Modular',
      title: 'High-Strength Modular Fly Ash Brick',
      subtitle: '230 × 110 × 70-75 mm • 7.5–10+ N/mm²',
      image: '/images/village-bricks-closeup.jpg'
    },
    {
      id: 'heavy-duty-9-6',
      category: 'jumbo',
      tag: '9" × 6" × 3" Jumbo',
      title: 'Commercial Load-Bearing Jumbo Brick',
      subtitle: '230 × 150 × 75 mm • 10–12.5+ N/mm²',
      image: '/images/brick-construction.jpg'
    },
    {
      id: 'custom-units',
      category: 'custom',
      tag: 'Custom Spec',
      title: 'Custom Concrete & Fly Ash Masonry',
      subtitle: 'Engineered to Project Drawings',
      image: '/images/plant-setup.jpg'
    },
    {
      id: 'bulk-pallets',
      category: 'modular',
      tag: 'Bulk Dispatch',
      title: 'Palletized Yard & Fleet Supply',
      subtitle: 'Direct MIDC Chandrapur Delivery',
      image: '/images/village-dispatch-truck.jpg'
    }
  ];

  const filteredProducts = activeFilter === 'all'
    ? productCards
    : productCards.filter((p) => p.category === activeFilter);

  const qualityBenchmarks = [
    { num: '1.', title: 'Compressive Strength', value: '7.5 to 12.5+ N/mm²' },
    { num: '2.', title: 'Water Absorption', value: 'Under 12% – 15%' },
    { num: '3.', title: 'Dimensional Tolerance', value: '±1.5 mm Precision' },
    { num: '4.', title: 'Mortar & Plaster Savings', value: '20% – 25% Reduction' },
    { num: '5.', title: 'Transit Breakage Rate', value: 'Less than 2%' }
  ];

  return (
    <div>
      <SEOHead
        path="/"
        title="Samruddhi Enterprises | Fly Ash Bricks Manufacturer in Chandrapur District"
        description="High-strength, machine-moulded Fly Ash Bricks from Plot No. B-1, MIDC, Chandrapur. Direct bulk supply across Chandrapur District: Ballarpur, Warora, Bhadravati, Rajura, Mul, Bramhapuri & Chimur."
        keywords="Fly Ash Bricks Chandrapur, Fly Ash Bricks Manufacturer in Chandrapur District, MIDC Chandrapur Bricks, Fly Ash Bricks Ballarpur, Fly Ash Bricks Warora, Fly Ash Bricks Bhadravati, Fly Ash Bricks Rajura"
      />

      {/* ========================================================
          1. HERO BANNER + OVERLAPPING 3-COLUMN STAT STRIP
          ======================================================== */}
      <section className="relative pt-[104px] sm:pt-[116px] bg-brand-navyDeep">
        <div className="relative min-h-[480px] lg:min-h-[560px] flex items-center overflow-hidden">
          <img
            src="/images/plant-setup.jpg"
            alt="Samruddhi Enterprises Fly Ash Bricks Plant at MIDC Chandrapur"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, rgba(12, 45, 98, 0.85) 0%, rgba(12, 45, 98, 0.65) 55%, rgba(12, 45, 98, 0.35) 100%)'
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-20 pb-24 lg:pb-28">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
                <span>SAMRUDDHI ENTERPRISES • MIDC CHANDRAPUR</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display leading-[1.12] tracking-tight">
                High-Strength Fly Ash Bricks{' '}
                <span className="text-brand-gold block sm:inline">In Chandrapur District.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                Precision machine-moulded Fly Ash Bricks engineered at Plot No. B-1, MIDC, Chandrapur for residential, commercial, and industrial construction across Chandrapur District.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="px-7 py-3.5 bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-xs uppercase tracking-wider rounded shadow-lg transition-all inline-flex items-center gap-2"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={onOpenQuote}
                  className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs uppercase tracking-wider rounded transition-all inline-flex items-center gap-2"
                >
                  <span>Request A Quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3-COLUMN OVERLAPPING STAT STRIP (Bricks Theme Signature) */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:ml-auto lg:w-3/4 -mt-14 lg:-mt-16 grid grid-cols-1 sm:grid-cols-3 shadow-2xl">
            <div className="bg-brand-navy text-white p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <Factory className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black font-display leading-none">30,000+</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Bricks/Day Planned</div>
              </div>
            </div>

            <div className="bg-brand-gold text-brand-navy p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-brand-navy/10 flex items-center justify-center shrink-0">
                <Ruler className="w-6 h-6 text-brand-navy" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black font-display leading-none">±1.5mm</div>
                <div className="text-xs text-brand-navy/80 mt-1 font-bold">Dimensional Precision</div>
              </div>
            </div>

            <div className="bg-brand-navyDeep text-white p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black font-display leading-none">100%</div>
                <div className="text-xs text-slate-300 mt-1 font-medium">Hydraulic Compacted</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. WHAT WE DO (Dark Navy 3-Column Feature Block)
          ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-brand-navy uppercase tracking-tight">
              WHAT WE <span className="text-brand-gold">DO</span>
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Serving Chandrapur District builders, contractors, and homeowners since plant inception at MIDC Chandrapur.
            </p>
          </div>

          <div className="bg-brand-navy text-white rounded-xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="p-8 sm:p-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-xl bg-white/5 border border-brand-gold/30 flex items-center justify-center">
                <Layers className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-xl font-bold font-display">Hydraulic Brick Moulding</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                High-tonnage hydraulic presses deliver uniform compaction, eliminating internal voids and producing sharp 90° edges.
              </p>
              <Link to="/manufacturing-process" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:underline">
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-8 sm:p-10 text-center space-y-4 bg-brand-navyCard/60">
              <div className="w-14 h-14 mx-auto rounded-xl bg-white/5 border border-brand-gold/30 flex items-center justify-center">
                <Gauge className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-xl font-bold font-display">Precision Pan Mixing</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Computerized proportioning of thermal fly ash, OPC cement, and washed stone dust for peak pozzolanic bonding.
              </p>
              <Link to="/quality-assurance" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:underline">
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-8 sm:p-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-xl bg-white/5 border border-brand-gold/30 flex items-center justify-center">
                <Truck className="w-7 h-7 text-brand-gold" />
              </div>
              <h3 className="text-xl font-bold font-display">Chandrapur District Dispatch</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Scheduled bulk loading from Plot No. B-1, MIDC, Chandrapur to Ballarpur, Warora, Bhadravati, Rajura, Mul & Chimur.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:underline">
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/manufacturing-process"
              className="inline-block px-7 py-3 bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-xs uppercase tracking-wider rounded shadow transition-all"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. EXPERIENCE & ABOUT SPLIT SECTION
          ======================================================== */}
      <section className="py-16 lg:py-24 bg-brand-lightBg border-y border-brand-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block bg-brand-gold text-brand-navy px-6 py-4 rounded shadow-md">
                <div className="text-3xl sm:text-4xl font-black font-display leading-none">30K</div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider mt-1">Bricks / Day</div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display text-brand-navy leading-snug">
                Of Industry & <span className="text-brand-gold">Precision Manufacturing.</span>
              </h2>

              <p className="text-sm text-brand-text leading-relaxed">
                Samruddhi Enterprises operates a modern hydraulic Fly Ash Brick plant at Plot No. B-1, MIDC, Chandrapur. Every brick undergoes automated material batching, high-pressure compaction, and a 14–21 day controlled water curing schedule.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-brand-navy">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>IS:12894 Strength Benchmarks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>20–25% Less Plaster Mortar</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Zero Topsoil Excavation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Direct MIDC Weighbridge Dispatch</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-block px-7 py-3 bg-brand-navy hover:bg-brand-navyCard text-white font-bold text-xs uppercase tracking-wider rounded shadow transition-all"
                >
                  More About Us
                </Link>
              </div>
            </div>

            {/* Right Side Image + Overlapping Navy Badge */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-xl overflow-hidden shadow-xl border border-brand-line">
                <img
                  src="/images/village-curing-yard.jpg"
                  alt="Samruddhi Enterprises Curing Yard in Chandrapur"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              <div className="sm:absolute sm:-bottom-6 sm:left-6 bg-brand-navy text-white p-6 rounded-lg shadow-xl max-w-xs mt-4 sm:mt-0 border-l-4 border-brand-gold">
                <div className="text-xs font-mono text-brand-gold uppercase font-bold mb-1">MIDC Chandrapur</div>
                <div className="text-base font-bold font-display">Tested Quality Batch Supply</div>
                <p className="text-xs text-slate-300 mt-1">Consistent load-bearing durability across every pallet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. OUR COMPANY PRODUCTS (Bricks Grid + Navy Overlay Captions)
          ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-brand-navy uppercase tracking-tight">
              OUR COMPANY <span className="text-brand-gold">PRODUCTS</span>
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Machine-moulded Fly Ash Brick profiles engineered for residential, commercial, and industrial masonry.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All' },
              { id: 'modular', label: 'Modular 9×4×3' },
              { id: 'jumbo', label: 'Jumbo 9×6×3' },
              { id: 'custom', label: 'Custom Units' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-1.5 rounded text-xs font-semibold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-brand-gold text-brand-navy font-bold shadow-sm'
                    : 'bg-brand-lightBg text-brand-muted hover:text-brand-navy border border-brand-line'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((item) => (
              <Link
                key={item.id}
                to="/products"
                className="group relative rounded-xl overflow-hidden shadow-card hover:shadow-premium transition-all bg-white border border-brand-line"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-brand-navy text-white p-4">
                  <span className="text-[11px] font-mono text-brand-gold uppercase font-bold block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-bold font-display leading-snug group-hover:text-brand-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. MULTI-DISCIPLINED MANUFACTURING SOLUTIONS (Circular Gold Icons)
          ======================================================== */}
      <section className="py-20 bg-brand-lightBg border-t border-brand-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-brand-navy uppercase leading-tight">
                MULTI-DISCIPLINED <span className="text-brand-gold">MASONRY SOLUTIONS</span>
              </h2>
              <p className="text-sm text-brand-text leading-relaxed">
                Every stage from raw material sourcing to curing is engineered to reduce site wastage, cut plaster mortar costs, and ensure long-term wall durability.
              </p>
              <Link
                to="/about"
                className="inline-block px-6 py-3 bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-xs uppercase tracking-wider rounded shadow transition-all"
              >
                More About Us
              </Link>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {[
                {
                  icon: <Layers className="w-6 h-6 text-brand-navy" />,
                  title: 'Raw Material & Sieve Grading',
                  desc: 'Thermal power plant fly ash and washed crusher dust verified for moisture and fineness.'
                },
                {
                  icon: <Droplet className="w-6 h-6 text-brand-navy" />,
                  title: '14–21 Day Controlled Curing',
                  desc: 'Continuous hydration misting yields 7.5–12.5+ N/mm² strength and <15% water absorption.'
                },
                {
                  icon: <Award className="w-6 h-6 text-brand-navy" />,
                  title: 'Batch Quality Inspection',
                  desc: 'Shift-wise dimensional caliper checks and compressive load testing before dispatch.'
                }
              ].map((sol, idx) => (
                <div key={idx} className="flex items-start gap-4 bg-white p-5 rounded-xl border border-brand-line shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center shrink-0 shadow">
                    {sol.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-brand-navy font-display">{sol.title}</h3>
                    <p className="text-xs text-brand-text mt-1 leading-relaxed">{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3 hidden lg:block">
              <div className="rounded-xl overflow-hidden shadow-lg border border-brand-line">
                <img
                  src="/images/brick-construction.jpg"
                  alt="Fly Ash Brick Wall Masonry"
                  className="w-full h-[380px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. DARK NAVY MID-PAGE BANNER
          ======================================================== */}
      <section className="relative py-20 bg-brand-navyDeep text-white overflow-hidden">
        <img
          src="/images/village-batching-mixer.jpg"
          alt="Automated Pan Mixer at Samruddhi Enterprises"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-brand-navyDeep/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-5">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
            Plot No. B-1, MIDC, Chandrapur
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display leading-tight">
            Build Stronger Structures <span className="text-brand-gold">Across Chandrapur District</span>
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Direct factory pricing, guaranteed count per truckload, and fast dispatch to sites in Chandrapur, Ballarpur, Warora, Bhadravati, and Rajura.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenQuote}
              className="px-8 py-3.5 bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-bold text-xs uppercase tracking-wider rounded shadow-lg transition-all inline-flex items-center gap-2"
            >
              <span>Calculate Brick Requirement</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. QUALITY BENCHMARKS SPLIT SECTION (1–5 Numbered List + Photo + Spec Card)
          ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-brand-navy uppercase tracking-tight">
              QUALITY <span className="text-brand-gold">BENCHMARKS</span>
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Engineering metrics verified at our MIDC Chandrapur manufacturing facility.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              {qualityBenchmarks.map((b, i) => (
                <div key={i} className="flex items-center gap-4 p-3.5 rounded-lg border border-brand-line bg-brand-lightBg">
                  <span className="text-2xl font-black font-display text-brand-gold w-8">{b.num}</span>
                  <div>
                    <div className="text-sm font-bold text-brand-navy">{b.title}</div>
                    <div className="text-xs font-mono text-brand-muted">{b.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl overflow-hidden shadow-lg border border-brand-line">
                <img
                  src="/images/village-bricks-closeup.jpg"
                  alt="High-Strength Fly Ash Bricks Close-up"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 bg-brand-lightBg p-7 rounded-xl border border-brand-line space-y-4">
              <span className="text-xs font-mono font-bold uppercase text-brand-goldInk">Direct Plant Desk</span>
              <h3 className="text-2xl font-bold font-display text-brand-navy">Samruddhi Enterprises</h3>
              <p className="text-xs sm:text-sm text-brand-text leading-relaxed">
                Reach our factory team directly for batch test specifications, brick pricing per 1,000 units, and bulk truckload scheduling.
              </p>
              <div className="space-y-2 text-xs font-mono text-brand-navy pt-2 border-t border-brand-line">
                <div><strong>Address:</strong> {businessConfig.contact.location}</div>
                <div><strong>Phone:</strong> {businessConfig.contact.phonePrimary}</div>
                <div><strong>Alt:</strong> {businessConfig.contact.phoneSecondary}</div>
                <div><strong>Email:</strong> {businessConfig.contact.email}</div>
              </div>
              <Link
                to="/quality-assurance"
                className="inline-flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-gold uppercase tracking-wider pt-1"
              >
                <span>View Full QC Standards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. DUAL SPLIT BANNER (Navy Half | Gold Half)
          ======================================================== */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-brand-navy text-white p-10 sm:p-16 flex flex-col justify-center items-start space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
            Eco-Friendly Manufacturing
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-display leading-snug">
            Zero Topsoil Depletion. Up to 40% Lower Carbon Footprint.
          </h3>
          <p className="text-sm text-slate-300 max-w-md">
            Replacing conventional clay kiln bricks with industrial thermal fly ash masonry preserves fertile agricultural topsoil across Chandrapur District.
          </p>
          <Link
            to="/about"
            className="w-10 h-10 rounded bg-brand-gold hover:bg-brand-goldHover text-brand-navy flex items-center justify-center transition-colors"
            aria-label="Learn about eco-friendly manufacturing"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="bg-brand-gold text-brand-navy p-10 sm:p-16 flex flex-col justify-center items-start space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-navy/80 font-bold">
            Bulk & Retail Supply
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-display leading-snug">
            Bringing Your Construction Plans To Life
          </h3>
          <p className="text-sm text-brand-navy/85 max-w-md font-medium">
            Get transparent commercial pricing and guaranteed on-site delivery across Chandrapur, Ballarpur, Warora, Bhadravati, and Rajura.
          </p>
          <button
            onClick={onOpenQuote}
            className="px-7 py-3 bg-brand-navy hover:bg-brand-navyCard text-white font-bold text-xs uppercase tracking-wider rounded shadow transition-all"
          >
            Request A Quote
          </button>
        </div>
      </section>

      {/* ========================================================
          9. SECTORS WE SERVE (3-Card Row)
          ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-brand-navy uppercase tracking-tight">
              CONSTRUCTION <span className="text-brand-gold">APPLICATIONS</span>
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Trusted across residential, commercial, and industrial construction projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessConfig.applications.slice(0, 3).map((app, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden border border-brand-line shadow-card bg-white flex flex-col">
                <div className="h-52 overflow-hidden">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-brand-goldInk">
                      {app.tag}
                    </span>
                    <h3 className="text-lg font-bold text-brand-navy font-display mt-1">
                      {app.title}
                    </h3>
                    <p className="text-xs text-brand-text mt-2 leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-gold pt-3"
                  >
                    <span>Explore Brick Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}