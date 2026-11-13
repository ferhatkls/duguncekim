'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { contactContent } from '@/content/contact';
import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { InstagramIcon } from '@/components/ui/Icons';

export function ContactSection() {
  const { sidebar, form } = contactContent;

  const [formData, setFormData] = useState({
    names: '',
    email: '',
    phone: '',
    date: '',
    location: '',
    story: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.names || !formData.email) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      names: '',
      email: '',
      phone: '',
      date: '',
      location: '',
      story: '',
    });
    setSubmitted(false);
  };

  return (
    <div className="py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details & Veil Photo */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <Reveal variant="fade-up" delay={100}>
              <div className="bg-forest-deep p-8 sm:p-10 border border-forest-border/40">
                <span className="text-coral text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase block mb-3">
                  {sidebar.location}
                </span>

                <h2 className="font-serif text-[28px] sm:text-[34px] font-normal leading-[1.2] text-cream mb-6">
                  {sidebar.title}
                </h2>

                <div className="space-y-4 pt-4 border-t border-forest-border/30 mb-8">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-sage mb-1">
                      TELEFON
                    </p>
                    <a
                      href={sidebar.phoneHref}
                      className="inline-flex items-center space-x-2 text-[15px] font-serif text-cream hover:text-coral transition-colors"
                    >
                      <Phone className="w-4 h-4 text-coral shrink-0" />
                      <span>{sidebar.phone}</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-sage mb-1">
                      SOSYAL MEDYA
                    </p>
                    <div className="inline-flex items-center space-x-2 text-[13px] text-cream/90 select-none cursor-default">
                      <InstagramIcon className="w-4 h-4 text-coral shrink-0" />
                      <span>{sidebar.instagramHandle}</span>
                    </div>
                  </div>
                </div>

                {/* Working WhatsApp Link Button */}
                <a
                  href={sidebar.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-coral text-forest hover:bg-coral-hover text-[12px] font-semibold tracking-[0.12em] uppercase py-3.5 px-6 transition-colors shadow-sm select-none"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{sidebar.whatsappButtonText}</span>
                </a>
              </div>
            </Reveal>

            {/* Veil Photo Underneath Contact Box */}
            <ImageReveal delay={250}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-forest-deep border border-forest-border/40">
                <Image
                  src={sidebar.image}
                  alt={sidebar.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-forest-deep/10" />
              </div>
            </ImageReveal>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal variant="fade-up" delay={200}>
              <div
                id="iletisim-formu"
                className="scroll-mt-28 bg-forest-deep p-8 sm:p-10 lg:p-12 border border-forest-border/40"
              >
                {submitted ? (
                  <div className="py-12 sm:py-16 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-forest border border-coral/60 flex items-center justify-center mx-auto text-coral">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-[30px] sm:text-[36px] font-normal text-cream">
                      {form.successMessage.title}
                    </h3>
                    <p className="text-sage text-[15px] sm:text-[16px] leading-[1.65] max-w-md mx-auto">
                      {form.successMessage.description}
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-[12px] font-semibold tracking-[0.12em] uppercase text-cream/80 hover:text-coral border border-forest-border/50 py-3 px-6 transition-colors"
                      >
                        YENİ TALEP OLUŞTUR
                      </button>
                      <a
                        href={sidebar.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-coral text-forest text-[12px] font-semibold tracking-[0.12em] uppercase py-3 px-6 hover:bg-coral-hover transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WHATSAPP İLE YAZIN</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Names Field */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.names} <span className="text-coral">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.names}
                        onChange={(e) =>
                          setFormData({ ...formData, names: e.target.value })
                        }
                        placeholder={form.placeholders.names}
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none"
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.email} <span className="text-coral">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder={form.placeholders.email}
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none"
                      />
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.phone}
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder={form.placeholders.phone}
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none"
                      />
                    </div>

                    {/* Wedding Date Field */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.date}
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none scheme-dark"
                      />
                    </div>

                    {/* Location Field */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.location}
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        placeholder={form.placeholders.location}
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none"
                      />
                    </div>

                    {/* Story Textarea */}
                    <div>
                      <label className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-cream mb-2">
                        {form.labels.story}
                      </label>
                      <textarea
                        rows={4}
                        value={formData.story}
                        onChange={(e) =>
                          setFormData({ ...formData, story: e.target.value })
                        }
                        placeholder={form.placeholders.story}
                        className="w-full bg-forest border border-forest-border/60 text-cream placeholder-sage/50 text-[14px] px-4 py-3.5 focus:outline-none focus:border-coral transition-colors rounded-none resize-y"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button type="submit" variant="primary" className="w-full py-4">
                        {form.labels.submit}
                      </Button>
                    </div>

                    {/* Direct conversation notice */}
                    <p className="text-sage text-[12px] leading-[1.6] pt-3 text-center sm:text-left">
                      {form.directNotice}
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
