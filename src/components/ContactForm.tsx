"use client";

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { useSweet } from '@/components/SweetProvider/SweetProvider';

const getContactSchema = (t: any) => z.object({
  name: z.string().min(2, t('errors.nameMin')),
  company: z.string().optional(),
  email: z.string().email(t('errors.invalidEmail')),
  phone: z.string().min(5, t('errors.invalidPhone')),
  country: z.string().min(2, t('errors.countryRequired')),
  projectType: z.string().min(1, t('errors.projectTypeRequired')),
  message: z.string().min(10, t('errors.messageMin')),
});

type ContactFormValues = z.infer<ReturnType<typeof getContactSchema>>;

export function ContactForm() {
  const t = useTranslations('contact');
  const swal = useSweet();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const schema = getContactSchema(t);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      country: '',
      projectType: '',
      message: '',
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    
    // Use SweetAlert for success message
    swal.success(t('form.successTitle'), t('form.successMessage'));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field>
          <FieldLabel htmlFor="name">{t('form.name')}</FieldLabel>
          <Input id="name" {...register('name')} />
          <FieldError errors={[errors.name]} />
        </Field>
        
        <Field>
          <FieldLabel htmlFor="company">{t('form.company')}</FieldLabel>
          <Input id="company" {...register('company')} />
          <FieldError errors={[errors.company]} />
        </Field>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field>
          <FieldLabel htmlFor="email">{t('form.email')}</FieldLabel>
          <Input id="email" type="email" dir="ltr" {...register('email')} />
          <FieldError errors={[errors.email]} />
        </Field>
        
        <Field>
          <FieldLabel htmlFor="phone">{t('form.phone')}</FieldLabel>
          <Input id="phone" type="tel" dir="ltr" {...register('phone')} />
          <FieldError errors={[errors.phone]} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field>
          <FieldLabel htmlFor="country">{t('form.country')}</FieldLabel>
          <Input id="country" {...register('country')} />
          <FieldError errors={[errors.country]} />
        </Field>
        
        <Field>
          <FieldLabel htmlFor="projectType">{t('form.projectType')}</FieldLabel>
          <Controller
            control={control}
            name="projectType"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="projectType">
                  <SelectValue placeholder={t('form.selectPlaceholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consulting">{t('form.options.consulting')}</SelectItem>
                  <SelectItem value="market-study">{t('form.options.market-study')}</SelectItem>
                  <SelectItem value="partner-search">{t('form.options.partner-search')}</SelectItem>
                  <SelectItem value="commercial-rep">{t('form.options.commercial-rep')}</SelectItem>
                  <SelectItem value="algeria-dev">{t('form.options.algeria-dev')}</SelectItem>
                  <SelectItem value="other">{t('form.options.other')}</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[errors.projectType]} />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="message">{t('form.message')}</FieldLabel>
        <Textarea id="message" rows={5} className="resize-none" {...register('message')} />
        <FieldError errors={[errors.message]} />
      </Field>

      <div className="flex justify-center pt-4">
        <Button type="submit" variant="gold" size="lg" className="w-full md:w-2/3" disabled={isSubmitting}>
          {isSubmitting ? t('form.submitting') : t('form.submit')}
        </Button>
      </div>
    </form>
  );
}
