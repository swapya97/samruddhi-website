import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SEOHead from '../components/SEOHead';
import { businessConfig } from '../data/businessInfo';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: 'Fly Ash Bricks Supply',
    projectLocation: '',
    quantity: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Valid 10-digit phone number is required';
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email address is required';
    if (!formData.message.trim()) errs.message = 'Please provide details of your requirement';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Samruddhi Enterprises,\n\nI have an inquiry regarding Fly Ash Bricks:\n` +
      `• Name: ${formData.name || 'Inquirer'}\n` +
      `• Phone: ${formData.phone || 'Not provided'}\n` +
      `• Enquiry Type: ${formData.enquiryType}\n` +
      `• Site Location: ${formData.projectLocation || 'Chandrapur District'}\n` +
      `• Quantity: ${formData.quantity || 'To be decided'} bricks\n` +
      `• Requirement: ${formData.message || 'Please send pricing and dispatch schedule'}\n\n` +
      `Looking forward to your prompt response.`
    );
    window.open(`https://wa.me/${businessConfig.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white">
      <SEOHead
        path="/contact"
        title="Contact & Bulk Order | Samruddhi Enterprises MIDC Chandrapur"
        description="Order Fly Ash Bricks directly from Plot No. B-1, MIDC, Chandrapur. Call +91 96378 69850, +91 92264 41562, +91 91757 83542 for delivery across Chandrapur District."
        keywords="Contact Samruddhi Enterprises Chandrapur, Fly Ash Bricks Dealer Chandrapur District, Fly Ash Bricks Bulk Order Ballarpur Warora Bhadravati"
      />

      <PageHero
        kicker="Commercial Inquiries"
        title="Contact Samruddhi Enterprises, Chandrapur"
        subtitle="Get in touch with our MIDC Chandrapur plant dispatch and sales desk for bulk pricing and site delivery across Chandrapur District."
        breadcrumb={[{ label: 'Contact Us' }]}
        highlightWord="Chandrapur"
        bgImage="/images/village-dispatch-truck.jpg"
      />

      {/* HAVE SOME QUESTIONS? + 3 CIRCULAR GOLD INFO CARDS (Contact 01 Reference) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-brand-navy">
              Have Some Questions?
            </h2>
            <p className="mt-3 text-sm text-brand-muted leading-relaxed">
              Thank you for your interest in Samruddhi Fly Ash Bricks. Reach our plant desk directly or submit your brick requirement below.
            </p>
          </div>

          {/* 3 Horizontal Info Cards with Circular Gold Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="p-6 rounded-xl bg-white border border-brand-line shadow-card flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center shrink-0 shadow">
                <MapPin className="w-6 h-6 text-brand-navy" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-brand-muted font-bold">Plant Address</div>
                <p className="text-sm font-bold text-brand-navy mt-0.5">
                  {businessConfig.contact.addressFull}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-brand-line shadow-card flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center shrink-0 shadow">
                <Mail className="w-6 h-6 text-brand-navy" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-brand-muted font-bold">Email Address</div>
                <a href={`mailto:${businessConfig.contact.email}`} className="block text-sm font-bold text-brand-navy hover:text-brand-gold mt-0.5">
                  {businessConfig.contact.email}
                </a>
                <a href={`mailto:${businessConfig.contact.salesEmail}`} className="block text-xs text-brand-muted hover:text-brand-navy">
                  {businessConfig.contact.salesEmail}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-brand-line shadow-card flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-brand-gold flex items-center justify-center shrink-0 shadow">
                <Phone className="w-6 h-6 text-brand-navy" />
              </div>
              <div className="font-mono">
                <div className="text-xs uppercase text-brand-muted font-bold">Plant Helpline</div>
                <a href={`tel:${businessConfig.contact.phonePrimary}`} className="block text-sm font-bold text-brand-navy hover:text-brand-gold mt-0.5">
                  {businessConfig.contact.phonePrimary}
                </a>
                <a href={`tel:${businessConfig.contact.phoneSecondary}`} className="block text-xs font-semibold text-brand-text hover:text-brand-navy">
                  {businessConfig.contact.phoneSecondary} • {businessConfig.contact.phoneTertiary}
                </a>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH MAP + OVERLAPPING GOLD REQUEST FOR QUOTE CARD (Contact 01 Reference) */}
          <div className="relative">
            <div className="w-full h-80 sm:h-[430px] rounded-xl overflow-hidden border border-brand-line shadow-card bg-slate-200">
              <iframe
                title="Samruddhi Enterprises Factory Location"
                src={businessConfig.contact.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8 lg:mt-0">
              {/* Left Bottom Summary under Map */}
              <div className="lg:col-span-7 lg:pt-12 space-y-5">
                <h3 className="text-3xl sm:text-[34px] font-bold font-display text-brand-navy leading-[1.22] max-w-sm">
                  Multi-Disciplined Masonry Solutions
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed max-w-md">
                  Supplying high-strength 9×4×3 and 9×6×3 Fly Ash Bricks across Chandrapur, Ballarpur, Warora, Bhadravati, Rajura, Mul, Bramhapuri & Chimur.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/about"
                    className="px-7 py-3.5 bg-brand-gold hover:bg-brand-goldHover text-brand-navy font-semibold text-sm rounded shadow-sm transition-all"
                  >
                    More About Us
                  </Link>
                  <button
                    onClick={handleDirectWhatsApp}
                    className="px-6 py-3.5 bg-brand-navy hover:bg-brand-navyCard text-white font-semibold text-sm rounded shadow-sm transition-all flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-brand-gold" />
                    <span>WhatsApp Desk</span>
                  </button>
                </div>
              </div>

              {/* Right Overlapping Gold Quote Form Card (Portrait Width Matching Reference) */}
              <div className="lg:col-span-5 lg:-mt-52 relative z-10 flex lg:justify-end">
                <div className="w-full max-w-[440px] bg-brand-gold p-9 sm:p-11 rounded-sm shadow-2xl">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl sm:text-[26px] font-bold font-display text-brand-navy">
                      Request For Quote
                    </h3>
                    <p className="text-xs text-brand-navy/80 mt-1.5 font-medium">
                      Direct factory dispatch from MIDC, Chandrapur
                    </p>
                  </div>

                  {submitted ? (
                    <div className="bg-white rounded p-6 text-center space-y-4">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                      <h4 className="text-lg font-bold text-brand-navy font-display">Inquiry Recorded</h4>
                      <p className="text-xs text-brand-text">
                        Thank you, <strong>{formData.name}</strong>. Our Chandrapur plant team will contact you shortly.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2 justify-center">
                        <button
                          onClick={handleDirectWhatsApp}
                          className="px-5 py-2.5 rounded bg-brand-navy text-white font-bold text-xs uppercase flex items-center justify-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4 text-brand-gold" />
                          <span>Send via WhatsApp</span>
                        </button>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="px-4 py-2.5 rounded border border-brand-line text-brand-navy text-xs font-semibold"
                        >
                          New Inquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Name *"
                          className="w-full px-4 py-3.5 rounded-sm bg-white text-brand-navy text-sm placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-navy"
                        />
                        {errors.name && <span className="text-[11px] font-bold text-red-900 mt-1 block">{errors.name}</span>}
                      </div>

                      <div>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Email (Optional)"
                          className="w-full px-4 py-3.5 rounded-sm bg-white text-brand-navy text-sm placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-navy"
                        />
                        {errors.email && <span className="text-[11px] font-bold text-red-900 mt-1 block">{errors.email}</span>}
                      </div>

                      <div>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Phone *"
                          className="w-full px-4 py-3.5 rounded-sm bg-white text-brand-navy text-sm placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-navy"
                        />
                        {errors.phone && <span className="text-[11px] font-bold text-red-900 mt-1 block">{errors.phone}</span>}
                      </div>

                      <div>
                        <input
                          type="text"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Site Location & Brick Requirement *"
                          className="w-full px-4 py-3.5 rounded-sm bg-white text-brand-navy text-sm placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-navy"
                        />
                        {errors.message && <span className="text-[11px] font-bold text-red-900 mt-1 block">{errors.message}</span>}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-sm bg-brand-navy hover:bg-brand-navyDeep text-white font-bold text-xs uppercase tracking-wider shadow transition-all flex items-center justify-center gap-2"
                      >
                        <span>CONTACT US NOW</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
