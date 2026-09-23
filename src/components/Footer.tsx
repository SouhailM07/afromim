import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('common');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <img 
                src="/afromim-icon.png" 
                alt="Afromim Icon" 
                className="h-10 w-auto invert transition-transform duration-500 group-hover:scale-105" 
              />
              <span className="font-sans font-bold text-xl tracking-[0.2em] text-white uppercase">
                Afromim
              </span>
            </Link>
            <p className="text-brand-gray-light/80 text-sm leading-relaxed mb-6">
              Bureau d'affaires et de développement commercial en Algérie. 
              Votre partenaire de confiance pour explorer, connecter et réussir.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-brand-gold">Navigation</h3>
            <ul className="space-y-4 text-sm text-brand-gray-light/80">
              <li><Link href="/" className="hover:text-white transition-colors">{t('home')}</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">{t('about')}</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">{t('services')}</Link></li>
              <li><Link href="/international-business" className="hover:text-white transition-colors">{t('international')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-brand-gold">Services</h3>
            <ul className="space-y-4 text-sm text-brand-gray-light/80">
              <li><Link href="/services/consulting" className="hover:text-white transition-colors">Conseil aux entreprises</Link></li>
              <li><Link href="/services/market-studies" className="hover:text-white transition-colors">Études de marché</Link></li>
              <li><Link href="/services/business-matching" className="hover:text-white transition-colors">Mise en relation</Link></li>
              <li><Link href="/services/commercial-representation" className="hover:text-white transition-colors">Représentation commerciale</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-brand-gold">Contact</h3>
            <address className="not-italic space-y-4 text-sm text-brand-gray-light/80">
              <p>
                <strong className="block text-white mb-1">Siège social</strong>
                [Adresse de l'entreprise]<br/>
                Alger, Algérie
              </p>
              <p>
                <strong className="block text-white mb-1">Email</strong>
                <a href="mailto:contact@afromim.com" className="hover:text-white transition-colors">contact@afromim.com</a>
              </p>
              <p>
                <strong className="block text-white mb-1">Téléphone</strong>
                <a href="tel:+213000000000" className="hover:text-white transition-colors" dir="ltr">+213 00 000 00 00</a>
              </p>
            </address>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-gray-light/60">
          <p>&copy; {currentYear} Afromim Bureau d'Affaires. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Politique de confidentialité</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
