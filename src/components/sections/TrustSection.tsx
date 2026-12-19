"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function TrustSection() {
  const t = useTranslations('home');

  const items = [
    {
      title: t('trustItems.0.title'),
      description: t('trustItems.0.description'),
    },
    {
      title: t('trustItems.1.title'),
      description: t('trustItems.1.description'),
    },
    {
      title: t('trustItems.2.title'),
      description: t('trustItems.2.description'),
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#FDFBF7] dark:bg-[#0B1120] relative z-20 border-t border-brand-navy/5 dark:border-white/5">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy dark:text-white leading-tight tracking-tight mb-6">
                {t('trustTitle')}
              </h2>
              <div className="w-12 h-[1px] bg-brand-gold mb-6"></div>
              <p className="text-brand-gray dark:text-white/70 text-lg max-w-md">
                Notre engagement repose sur une connaissance approfondie du marché, un réseau solide, et une exécution irréprochable.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-12">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.32, 0.72, 0, 1] }}
                className="group border-b border-brand-navy/10 dark:border-white/10 pb-12 last:border-0"
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                  <div className="text-brand-gold font-serif italic text-2xl font-light opacity-60">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy dark:text-white mb-4 group-hover:text-brand-gold transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="text-brand-gray dark:text-white/70 text-lg leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
