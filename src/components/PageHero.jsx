import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PageHero({
  kicker,
  title,
  subtitle,
  breadcrumb = [],
  highlightWord = "",
  bgImage = "/images/plant-setup.jpg"
}) {
  return (
    <div className="pt-[104px] sm:pt-[116px] bg-brand-navyDeep">
      {/* Main Banner */}
      <div className="relative py-14 sm:py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navyDeep/80 via-brand-navy/65 to-brand-navyDeep/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {kicker && (
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-3">
              {kicker}
            </span>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight leading-tight max-w-4xl mx-auto">
            {highlightWord && title.includes(highlightWord) ? (
              <>
                {title.split(highlightWord)[0]}
                <span className="text-brand-gold">{highlightWord}</span>
                {title.split(highlightWord)[1]}
              </>
            ) : (
              title
            )}
          </h1>

          {subtitle && (
            <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Solid Navy Breadcrumb Strip (Bricks Construction Theme) */}
      <div className="bg-brand-navy border-t border-white/10 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 text-xs font-semibold text-white">
          <Link to="/" className="hover:text-brand-gold transition-colors">
            Home
          </Link>
          {breadcrumb.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-brand-gold transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-brand-gold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
