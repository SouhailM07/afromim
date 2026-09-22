"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

// Note: In a real app we would use shadcn/ui Form components for accessibility,
// but we'll build a custom accessible form for simplicity here

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Invalid phone number'),
  country: z.string().min(2, 'Country is required'),
  projectType: z.string().min(1, 'Please select a project type'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  // const t = useTranslations('contact'); // Would load localized strings here
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="bg-brand-gray-light p-8 rounded-xl text-center">
        <div className="text-brand-gold w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-brand-navy mb-2">Message envoyé</h3>
        <p className="text-brand-gray">
          Nous vous remercions pour votre message. Notre équipe vous contactera dans les plus brefs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="name">
            Nom / Prénom *
          </label>
          <input
            {...register('name')}
            id="name"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="company">
            Entreprise
          </label>
          <input
            {...register('company')}
            id="company"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="email">
            Email *
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
            dir="ltr"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="phone">
            Téléphone *
          </label>
          <input
            {...register('phone')}
            type="tel"
            id="phone"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
            dir="ltr"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="country">
            Pays *
          </label>
          <input
            {...register('country')}
            id="country"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
          />
          {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="projectType">
            Type de projet *
          </label>
          <select
            {...register('projectType')}
            id="projectType"
            className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white"
          >
            <option value="">Sélectionner...</option>
            <option value="consulting">Conseil</option>
            <option value="market-study">Étude de marché</option>
            <option value="partner-search">Recherche de partenaire</option>
            <option value="commercial-rep">Représentation commerciale</option>
            <option value="algeria-dev">Développement en Algérie</option>
            <option value="other">Autre</option>
          </select>
          {errors.projectType && <p className="text-red-500 text-xs mt-1">{errors.projectType.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-navy mb-2" htmlFor="message">
          Message *
        </label>
        <textarea
          {...register('message')}
          id="message"
          rows={5}
          className="w-full px-4 py-3 rounded-md border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white resize-none"
        ></textarea>
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="gold" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
      </Button>
    </form>
  );
}
