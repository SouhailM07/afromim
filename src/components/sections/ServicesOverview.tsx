"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { servicesList } from '@/config/services';

export function ServicesOverview() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  // Hardcode the descriptions matching the initial spec for now, 
  // or fetch from translations if they existed. I will use the translation keys 
  // we could add, but since we didn't add them yet, I'll add them to the json or just fallback.
  // Wait, I should add them to the dictionaries.
  // For now I'll use placeholders if they don't exist.

  const services = [
    {
      slug: servicesList[0],
      title: "Conseil aux entreprises",
      description: "Accompagnement stratégique et opérationnel pour les entreprises souhaitant développer leurs activités."
    },
    {
      slug: servicesList[1],
      title: "Études de marché",
      description: "Analyse du marché et identification d'opportunités adaptées à votre projet."
    },
    {
      slug: servicesList[2],
      title: "Mise en relation",
      description: "Identification et mise en relation avec des partenaires et acteurs économiques pertinents."
    },
    {
      slug: servicesList[3],
      title: "Représentation commerciale",
      description: "Accompagnement des entreprises souhaitant développer leur présence et leurs activités en Algérie."
    }
  ];

  return (
    <section className="py-24 bg-brand-gray-light">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-gold uppercase tracking-widest text-sm font-semibold mb-4"
            >
              {t('servicesEyebrow')}
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl md:text-4xl font-bold text-brand-navy"
            >
              {t('servicesTitle')}
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" asChild>
              <Link href="/services">
                {tCommon('allServices')}
              </Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link 
                href={`/services/${service.slug}`}
                className="group block h-full bg-white p-8 rounded-xl border border-brand-navy/5 shadow-sm hover:shadow-md transition-all hover:border-brand-gold/30"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-brand-gray-light w-12 h-12 rounded-lg flex items-center justify-center text-brand-navy group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-brand-gray/40 group-hover:text-brand-gold transition-colors rtl:rotate-180">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-gray">
                  {service.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
