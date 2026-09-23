import { useTranslations } from 'next-intl';
import { ContactForm } from '@/components/ContactForm';

export default function ContactPage() {
  // const t = useTranslations('contact'); // Would load contact specific translations

  return (
    <div className="pt-32 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-6">
              Parlons de votre projet
            </h1>
            <p className="text-xl text-brand-gray dark:text-white/70">
              Vous avez un projet en Algérie ou vous souhaitez en savoir plus sur nos services ?
              Contactez-nous pour une première consultation.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-brand-navy/10 dark:border-white/10 p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
