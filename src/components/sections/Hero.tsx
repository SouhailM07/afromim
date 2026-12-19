"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';

export function Hero() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center bg-white dark:bg-[#0F172A] overflow-hidden py-24 md:py-0">
      {/* Subtle film grain overlay for Editorial Luxury feel */}
      <div className="absolute inset-0 z-0 opacity-[0.03] mix-blend-multiply pointer-events-none" 
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} 
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-7xl pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="max-w-xl order-last lg:order-none text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center rounded-full px-4 py-1.5 border border-brand-navy/10 dark:border-white/10 bg-white/50 dark:bg-white/10 backdrop-blur-md mb-6 mx-auto lg:mx-0">
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-brand-navy/80 dark:text-white/80">
                {t('heroEyebrow')}
              </span>
            </div>

            <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-[4rem] text-brand-navy dark:text-white leading-[1.1] tracking-tight mb-6">
              Connecter <span className="italic text-brand-gold">l'Algérie</span><br/> 
              aux opportunités.
            </h1>
            
            <p className="text-base md:text-lg text-brand-navy/70 dark:text-white/70 leading-relaxed max-w-[45ch] mb-8">
              Afromim est un bureau d'affaires premium facilitant les partenariats stratégiques, 
              l'investissement et le développement commercial sur le marché algérien.
            </p>

            <div className="flex items-center gap-4">
              {/* Button-in-Button Pattern */}
              <Link 
                href="/contact" 
                className="group relative inline-flex items-center justify-between rounded-full bg-brand-navy dark:bg-white text-white dark:text-brand-navy pl-8 pr-2 py-2 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[0.98] hover:bg-brand-navy/95 dark:hover:bg-white/90"
              >
                <span className="font-medium mr-6 text-sm">{tCommon('requestConsultation')}</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 dark:bg-brand-navy/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 group-hover:bg-white/20 dark:group-hover:bg-brand-navy/20">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] rtl:group-hover:-translate-x-[2px] rtl:rotate-180">
                    <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                  </svg>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Logo / Visual Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
            className="flex justify-center order-first lg:order-none mb-8 lg:mb-0"
          >
            <div className="relative w-48 h-48 md:w-72 md:h-72 lg:w-[350px] lg:h-[350px] flex items-center justify-center overflow-hidden">
              <img 
                src="/afromim-logo.png" 
                alt="Afromim Logo" 
                className="w-full h-full object-contain dark:invert"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
