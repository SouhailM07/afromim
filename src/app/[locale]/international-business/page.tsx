import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default function InternationalBusinessPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-6">
            International Business
          </h1>
          <p className="text-xl text-brand-gray dark:text-white/70 mb-12">
            Afromim accompagne les entreprises étrangères dans leur compréhension du marché algérien 
            et leur recherche de partenaires et d'opportunités.
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="font-serif text-2xl font-bold text-brand-navy dark:text-white mb-4">Développer votre activité en Algérie</h2>
              <p className="text-brand-gray dark:text-white/70 leading-relaxed mb-4">
                L'Algérie offre de nombreuses opportunités pour les investisseurs et les entreprises 
                internationales. Notre équipe vous fournit l'expertise locale nécessaire pour naviguer 
                dans cet environnement avec succès.
              </p>
            </section>
            
            <section>
              <h2 className="font-serif text-2xl font-bold text-brand-navy dark:text-white mb-4">Comment nous travaillons</h2>
              <ul className="space-y-4">
                {[
                  "Comprendre votre projet et vos objectifs",
                  "Analyser vos besoins spécifiques au marché local",
                  "Identifier les opportunités pertinentes",
                  "Faciliter les mises en relation",
                  "Accompagner le développement de la relation"
                ].map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-brand-gold font-bold">{idx + 1}.</span>
                    <span className="text-brand-gray dark:text-white/70">{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="gold" size="lg" asChild>
              <Link href="/contact">
                Parler de votre projet
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
