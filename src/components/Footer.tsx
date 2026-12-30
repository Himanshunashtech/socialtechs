import React from 'react';
import { Mail, Globe } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white pt-8">
      <div className="site-shell flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <BrandLogo />
        
        <p className="text-xs text-slate-500">
          &copy; 2026 Socialtechs Digital Marketing. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="mailto:socialtechs.in@gmail.com"
            aria-label="Email Socialtechs"
            className="social-link"
          >
            <Mail className="size-4" />
          </a>
          <a
            href="https://socialtechs.in"
            target="_blank"
            rel="noreferrer"
            aria-label="Socialtechs Website"
            className="social-link"
          >
            <Globe className="size-4" />
          </a>
        </div>
      </div>
      <div className="fadu-marquee mt-8 w-full overflow-hidden bg-[#8785FF] py-2.5 sm:py-3 text-white">
        <div className="fadu-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {Array.from({ length: 6 }).map((_, i) => (
                <a
                  key={`${dup}-${i}`}
                  href="https://faducreatives.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-8 inline-flex items-baseline gap-2.5 text-white hover:opacity-85 transition-opacity whitespace-nowrap leading-none"
                >
                  <span className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/80">
                    Built by
                  </span>
                  <span className="text-lg sm:text-2xl font-medium tracking-tight">
                    faducreatives.com
                  </span>
                  <span className="ml-5 h-1.5 w-1.5 self-center rounded-full bg-white/80" aria-hidden="true" />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
