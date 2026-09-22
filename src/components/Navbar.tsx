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
    handleScroll(); // Initialize on mount
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/international-business', label: t('international') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/95 backdrop-blur-md border-brand-navy/10 py-3 shadow-sm" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold text-brand-navy">
            Afromim<span className="text-brand-gold">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href as any}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-gold",
                  isScrolled ? "text-brand-navy" : "text-brand-navy/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4 border-s border-brand-gray-light ps-4">
            <LanguageSwitcher />
            <Button variant="gold" size="sm" asChild>
              <Link href="/contact">
                {t('requestConsultation')}
              </Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Navigation Toggle (placeholder) */}
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button className="text-brand-navy p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
