"use client";

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { useTransition } from 'react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (nextLocale: string) => {
    startTransition(() => {
      // @ts-ignore
      router.replace(pathname, { locale: nextLocale });
    });
  };

  const languages = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
  ];

  return (
    <div className="flex items-center gap-1 bg-brand-gray-light rounded-md p-1 border border-brand-navy/10">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          disabled={isPending}
          className={cn(
            "text-xs font-semibold px-2 py-1 rounded transition-colors",
            locale === lang.code
              ? "bg-white text-brand-navy shadow-sm"
              : "text-brand-gray hover:text-brand-navy hover:bg-white/50"
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
