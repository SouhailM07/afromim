"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { servicesList } from '@/config/services';

export function ServicesOverview() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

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
    <section className="py-20 md:py-32 bg-white dark:bg-[#0F172A]">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy dark:text-white tracking-tight">
              Expertise &<br /> Domaines d'intervention
            </h2>
          </div>
          <div>
            <Link 
              href="/services"
              className="group relative inline-flex items-center justify-between rounded-full bg-white dark:bg-[#0F172A] text-brand-navy dark:text-white border border-brand-navy/10 dark:border-white/10 pl-6 pr-2 py-2 hover:bg-brand-gray-light transition-all"
            >
              <span className="font-medium mr-4 text-sm">{tCommon('allServices')}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy/5 group-hover:bg-brand-navy/10 transition-colors">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="rtl:rotate-180">
                  <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Asymmetrical Bento Grid with Doppelrand Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Large Span */}
          <div className="md:col-span-8 group relative bg-black/[0.03] dark:bg-white/[0.03] p-1.5 rounded-[2rem] ring-1 ring-black/5 dark:ring-white/5">
            <Link href={`/services/${services[0].slug}`} className="block h-full bg-white dark:bg-[#0F172A] rounded-[calc(2rem-0.375rem)] p-6 md:p-10 shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.99]">
              <div className="flex flex-col h-full justify-between min-h-[250px] md:min-h-[300px]">
                <div className="w-12 h-12 rounded-full border border-brand-navy/10 dark:border-white/10 flex items-center justify-center text-brand-navy dark:text-white mb-8">
                  <span className="font-serif italic font-bold">01</span>
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-brand-navy dark:text-white mb-4">
                    {services[0].title}
                  </h3>
                  <p className="text-brand-gray dark:text-white/70 text-lg max-w-md leading-relaxed">
                    {services[0].description}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 2: Small Span */}
          <div className="md:col-span-4 group relative bg-black/[0.03] dark:bg-white/[0.03] p-1.5 rounded-[2rem] ring-1 ring-black/5 dark:ring-white/5">
            <Link href={`/services/${services[1].slug}`} className="block h-full bg-brand-navy text-white rounded-[calc(2rem-0.375rem)] p-6 md:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.99]">
              <div className="flex flex-col h-full justify-between min-h-[250px] md:min-h-[300px]">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white mb-8">
                  <span className="font-serif italic font-bold text-brand-gold">02</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-4">
                    {services[1].title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {services[1].description}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 3: Small Span */}
          <div className="md:col-span-5 group relative bg-[#FDFBF7] dark:bg-[#0B1120] p-1.5 rounded-[2rem] ring-1 ring-black/5 dark:ring-white/5">
            <Link href={`/services/${services[2].slug}`} className="block h-full bg-white dark:bg-[#0F172A] rounded-[calc(2rem-0.375rem)] p-6 md:p-10 shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.99]">
              <div className="flex flex-col h-full justify-between min-h-[250px] md:min-h-[300px]">
                <div className="w-12 h-12 rounded-full border border-brand-navy/10 dark:border-white/10 flex items-center justify-center text-brand-navy dark:text-white mb-8">
                  <span className="font-serif italic font-bold">03</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy dark:text-white mb-4">
                    {services[2].title}
                  </h3>
                  <p className="text-brand-gray dark:text-white/70 leading-relaxed">
                    {services[2].description}
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Card 4: Large Span */}
          <div className="md:col-span-7 group relative bg-black/[0.03] dark:bg-white/[0.03] p-1.5 rounded-[2rem] ring-1 ring-black/5 dark:ring-white/5">
            <Link href={`/services/${services[3].slug}`} className="block h-full bg-white dark:bg-[#0F172A] rounded-[calc(2rem-0.375rem)] p-6 md:p-10 shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[0.99]">
              <div className="flex flex-col h-full justify-between min-h-[250px] md:min-h-[300px]">
                <div className="w-12 h-12 rounded-full border border-brand-navy/10 dark:border-white/10 flex items-center justify-center text-brand-navy dark:text-white mb-8">
                  <span className="font-serif italic font-bold">04</span>
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-brand-navy dark:text-white mb-4">
                    {services[3].title}
                  </h3>
                  <p className="text-brand-gray dark:text-white/70 text-lg max-w-md leading-relaxed">
                    {services[3].description}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
