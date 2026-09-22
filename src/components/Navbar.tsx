"use client";

import { useState, useEffect } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from './ui/button';

export function Navbar() {
  const t = useTranslations('common');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/international-business', label: t('international') },
  ];

  return (
    <div className={cn(
      "fixed left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
      isScrolled ? "top-6 px-4" : "top-0 px-0 md:px-8"
    )}>
      <header
        className={cn(
          "pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center w-full relative",
          isScrolled 
            ? "bg-white/85 backdrop-blur-xl border border-brand-navy/10 shadow-[0_8px_32px_-8px_rgba(15,23,42,0.1)] rounded-full px-6 py-3 max-w-5xl"
            : "bg-transparent border-transparent px-6 py-8 max-w-7xl"
        )}
      >
        {/* Left side (Logo) */}
        <div className="flex-1 flex items-center justify-start">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-brand-navy transition-transform duration-500 group-hover:scale-105">
              {/* The curved base */}
              <path d="M 40 100 C 40 150, 160 150, 160 100" stroke="currentColor" strokeWidth="24" strokeLinecap="round" />
              {/* The 'A' shape */}
              <path d="M 100 40 L 60 140 M 100 40 L 140 140" stroke="currentColor" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
              {/* The crossbar of the 'A' */}
              <line x1="75" y1="100" x2="125" y2="100" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
            </svg>
            <span className="font-sans font-bold text-lg tracking-[0.2em] text-brand-navy uppercase mt-0.5">
              Afromim
            </span>
          </Link>
        </div>

        {/* Center (Navigation) */}
        <nav className="hidden md:flex shrink-0 items-center">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href as any}
                className="text-base font-medium text-brand-navy/80 transition-colors hover:text-brand-navy"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        
        {/* Right side (Actions) */}
        <div className="flex-1 hidden md:flex items-center justify-end gap-6">
          <LanguageSwitcher />
          <Button variant="default" size="default" className="rounded-full px-6 text-sm font-medium" asChild>
            <Link href="/contact">
              {t('contact')}
            </Link>
          </Button>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex-1 flex items-center justify-end gap-4">
          <LanguageSwitcher />
          <button className="text-brand-navy p-2 bg-brand-navy/5 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </header>
    </div>
  );
}
