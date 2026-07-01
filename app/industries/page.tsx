'use client';

import {
  Rocket,
  Building2,
  Store,
  UtensilsCrossed,
  HeartPulse,
  Home,
  GraduationCap,
  ShoppingBag,
  User,
  Briefcase,
  ArrowRight,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import Link from 'next/link';

const industries = [
  {
    icon: Rocket,
    title: 'Startups',
    description:
      'Launch your startup with a powerful digital foundation. From MVP websites to growth hacking strategies, I help startups acquire their first customers and scale fast.',
    tags: ['MVP Development', 'Growth Hacking', 'Investor Decks', 'Landing Pages'],
    color: 'from-lavender-500 to-lavender-600',
    bg: 'bg-lavender-50',
  },
  {
    icon: Building2,
    title: 'Agencies',
    description:
      'White-label development and marketing support for digital agencies. Expand your service offerings without expanding your team.',
    tags: ['White-Label Dev', 'Campaign Management', 'SEO Services', 'Reporting'],
    color: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
  },
  {
    icon: Store,
    title: 'Local Businesses',
    description:
      'Help local businesses get discovered online. Local SEO, Google Business optimization, and targeted ads that bring nearby customers to your door.',
    tags: ['Local SEO', 'Google Business', 'Local Ads', 'Review Management'],
    color: 'from-mint-500 to-mint-600',
    bg: 'bg-mint-50',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurants',
    description:
      'Beautiful websites, online ordering integration, and social media marketing that fills your tables and grows your food brand.',
    tags: ['Menu Websites', 'Online Ordering', 'Social Media', 'Review Boosting'],
    color: 'from-lavender-500 to-sky-500',
    bg: 'bg-lavender-50',
  },
  {
    icon: HeartPulse,
    title: 'Clinics',
    description:
      'Professional digital presence for healthcare providers. HIPAA-aware websites, appointment booking, and patient acquisition strategies.',
    tags: ['Medical Websites', 'Appointment Booking', 'Patient Ads', 'Local SEO'],
    color: 'from-sky-500 to-mint-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Home,
    title: 'Real Estate',
    description:
      'Property listing websites, lead capture funnels, and targeted advertising that connects you with serious buyers and sellers.',
    tags: ['Property Listings', 'Lead Funnels', 'Retargeting', 'Virtual Tours'],
    color: 'from-mint-500 to-lavender-500',
    bg: 'bg-mint-50',
  },
  {
    icon: GraduationCap,
    title: 'Coaching Institutes',
    description:
      'Student acquisition through SEO, social media, and paid campaigns. Course websites and enrollment funnels that fill your batches.',
    tags: ['Course Websites', 'Student Ads', 'Content Marketing', 'Enrollment Funnels'],
    color: 'from-lavender-500 to-mint-500',
    bg: 'bg-lavender-50',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Brands',
    description:
      'High-converting online stores, product page optimization, and performance marketing that turns browsers into buyers.',
    tags: ['Store Development', 'Product Ads', 'Cart Optimization', 'Email Marketing'],
    color: 'from-sky-500 to-lavender-500',
    bg: 'bg-sky-50',
  },
  {
    icon: User,
    title: 'Personal Brands',
    description:
      'Build your authority online. Personal websites, content strategy, and social media growth for influencers, coaches, and thought leaders.',
    tags: ['Personal Websites', 'Content Strategy', 'Social Growth', 'Monetization'],
    color: 'from-mint-500 to-sky-500',
    bg: 'bg-mint-50',
  },
  {
    icon: Briefcase,
    title: 'Service Businesses',
    description:
      'From consultants to contractors — websites and marketing that position you as the go-to expert in your field.',
    tags: ['Service Websites', 'Lead Gen', 'Authority Content', 'Referral Systems'],
    color: 'from-lavender-500 to-sky-600',
    bg: 'bg-lavender-50',
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="gradient-blob w-[400px] h-[400px] bg-lavender-200 top-0 right-0 opacity-30" />
        <div className="gradient-blob w-[350px] h-[350px] bg-sky-200 bottom-0 left-0 opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Industries
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                Who I <span className="text-gradient">Work With</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                I have helped businesses across diverse industries grow their digital
                presence. Whatever your field, I can tailor a strategy that works.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              return (
                <ScrollReveal key={industry.title} delay={i * 0.05}>
                  <div className="group p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {industry.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {industry.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-lg ${industry.bg} text-xs font-medium text-foreground`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-6 p-8 lg:p-12 rounded-3xl bg-white/70 backdrop-blur-xl border border-lavender-100/60 shadow-xl">
              <h2 className="text-3xl font-bold">
                Don&apos;t See Your Industry?{' '}
                <span className="text-gradient">Let&apos;s Talk</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These are just a few examples. I adapt my approach to any industry.
                Reach out and let&apos;s discuss your specific needs.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/25 hover:shadow-lavender-500/40 transition-all hover:-translate-y-0.5"
              >
                Get in Touch <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
