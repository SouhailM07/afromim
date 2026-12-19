"use client";

import { useState, useEffect } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { buttonVariants } from './ui/button';

export function Navbar() {
  const t = useTranslations('common');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    <>
      <div className={cn(
        "fixed left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
        isScrolled ? "top-6 px-4" : "top-0 px-0 md:px-8"
      )}>
        <header
          className={cn(
            "pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center w-full relative",
            isScrolled 
              ? "bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-xl border border-brand-navy/10 dark:border-white/10 shadow-[0_8px_32px_-8px_rgba(15,23,42,0.1)] rounded-full px-6 py-3 max-w-6xl"
              : "bg-transparent border-transparent px-6 py-8 max-w-7xl"
          )}
        >
          {/* Left side (Logo) */}
          <div className="flex-1 flex items-center justify-start">
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <img 
                src="/afromim-icon.png" 
                alt="Afromim Icon" 
                className="h-9 w-auto dark:invert transition-transform duration-500 group-hover:scale-105" 
              />
              <span className="font-sans font-bold text-lg tracking-[0.2em] text-brand-navy dark:text-white uppercase">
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
                  className="group relative text-base font-medium text-brand-navy/80 dark:text-white/80 transition-colors hover:text-brand-navy dark:hover:text-white py-1"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-gold transition-all duration-300 ease-out group-hover:w-full rounded-full"></span>
                </Link>
              ))}
            </div>
          </nav>
          
          {/* Right side (Actions) */}
          <div className="flex-1 hidden md:flex items-center justify-end gap-4">
            <ThemeToggle />
            <LanguageSwitcher />
            <Link href="/contact" className={cn(buttonVariants({ variant: "default", size: "default" }), "rounded-full px-6 text-sm font-medium")}>
              {t('contact')}
            </Link>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="md:hidden flex-1 flex items-center justify-end gap-3">
            <ThemeToggle />
            <LanguageSwitcher />
            <button 
              className="text-brand-navy dark:text-white p-2 bg-brand-navy/5 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              )}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md transition-opacity duration-300 md:hidden pointer-events-auto flex flex-col justify-center items-center z-[40]",
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href as any}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif text-brand-navy dark:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-8 mt-4")}
          >
            {t('contact')}
          </Link>
        </nav>
      </div>
    </>
  );
}
