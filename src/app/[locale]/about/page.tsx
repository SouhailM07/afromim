import { useTranslations } from 'next-intl';

export default function AboutPage() {
  // const t = useTranslations('about');

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-6">À propos d'Afromim</h1>
        <div className="prose prose-lg text-brand-gray dark:text-white/70 max-w-3xl">
          <p>
            Afromim est un bureau d'affaires et de développement commercial basé en Algérie. 
            Nous accompagnons les entreprises, investisseurs et partenaires dans leurs projets de développement, 
            de représentation et de mise en relation.
          </p>
          <p>
            Notre mission est de faciliter les connexions pertinentes et d'identifier les opportunités 
            adaptées à vos objectifs de croissance sur le marché algérien et international.
          </p>
        </div>
      </div>
    </div>
  );
}
