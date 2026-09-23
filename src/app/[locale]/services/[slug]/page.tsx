import { useTranslations } from 'next-intl';
import { notFound } from 'next/navigation';
import { servicesList } from '@/config/services';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  
  if (!servicesList.includes(slug as any)) {
    notFound();
  }
  
  // Since we haven't created localized content for all services in the messages yet,
  // we would normally do: const t = useTranslations(`services.${slug}`);
  // For now, we'll just show placeholders based on the slug.
  
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-navy dark:text-white mb-6 capitalize">
          {slug.replace('-', ' ')}
        </h1>
        <div className="prose prose-lg max-w-3xl text-brand-gray dark:text-white/70 mb-12">
          <p>
            This is a placeholder for the {slug} service. 
            The content will be translated according to the active locale.
          </p>
        </div>
        
        <Button variant="gold" size="lg" asChild>
          <Link href="/contact">
            Contact us about this service
          </Link>
        </Button>
      </div>
    </div>
  );
}
