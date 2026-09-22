import { useTranslations } from 'next-intl';
import { ServicesOverview } from '@/components/sections/ServicesOverview';

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <div className="bg-brand-navy py-20 text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brand-gold">
            Nos Services
          </h1>
          <p className="text-xl text-brand-gray-light/80 max-w-2xl mx-auto">
            Des solutions sur mesure pour vous accompagner dans votre développement commercial
            et vos projets en Algérie.
          </p>
        </div>
      </div>
      
      <ServicesOverview />
    </div>
  );
}
