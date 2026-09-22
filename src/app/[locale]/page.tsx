import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { Hero } from '@/components/sections/Hero';
import { TrustSection } from '@/components/sections/TrustSection';
import { ServicesOverview } from '@/components/sections/ServicesOverview';

export default function HomePage() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  return (
    <>
      <Hero />
      <TrustSection />
      <ServicesOverview />
      
      {/* 
        Remaining sections to implement:
        - International Business section
        - Algeria section
        - Why Afromim
        - Process timeline
        - Final CTA
      */}
      
      <section className="py-24 bg-brand-navy text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 text-brand-gold">
            {t('ctaTitle')}
          </h2>
          <p className="text-xl text-brand-gray-light/90 max-w-2xl mx-auto mb-10">
            {t('ctaDescription')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="gold" size="lg" asChild>
              <Link href="/contact">
                {tCommon('requestConsultation')}
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 hover:text-white" asChild>
              <a href="https://wa.me/213000000000" target="_blank" rel="noopener noreferrer">
                {t('whatsappCta')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
