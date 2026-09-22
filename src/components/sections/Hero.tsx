"use client";

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';

export function Hero() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-brand-navy">
      {/* Background elegant pattern or subtle gradient */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold-light/20 via-brand-navy to-brand-navy"></div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-brand-gold uppercase tracking-widest text-sm md:text-base font-semibold mb-6">
            {t('heroEyebrow')}
          </p>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white max-w-5xl leading-tight mb-8"
        >
          {t('heroHeadline')}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-brand-gray-light/80 max-w-3xl mb-12"
        >
          {t('heroDescription')}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button variant="gold" size="lg" asChild>
            <Link href="/contact">
              {tCommon('requestConsultation')}
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="border-brand-gray-light/20 text-white hover:bg-white/10 hover:text-white" asChild>
            <Link href="/services">
              {tCommon('viewServices')}
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
