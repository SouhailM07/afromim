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
    <div className="flex items-center gap-1 bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-md rounded-full p-1 border border-black/5 dark:border-white/5 shadow-[inset_0_1px_1px_rgba(0,0,0,0.02)]">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => handleLanguageChange(lang.code)}
          disabled={isPending}
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
            locale === lang.code
              ? "bg-white dark:bg-[#0F172A] text-brand-navy dark:text-white shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)]"
              : "text-brand-navy/40 dark:text-white/40 hover:text-brand-navy/80 dark:hover:text-white/80 hover:bg-white/40 dark:hover:bg-white/10"
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
