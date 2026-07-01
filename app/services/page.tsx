'use client';

import {
  Globe,
  TrendingUp,
  Target,
  Megaphone,
  Users,
  BarChart3,
  Palette,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import Link from 'next/link';

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    subtitle: 'High-Performance Digital Experiences',
    description:
      'I build fast, responsive, and conversion-optimized websites that serve as the foundation of your digital presence. From landing pages to full-scale business websites, every project is crafted with modern technologies and best practices.',
    features: [
      'Custom React & Next.js Development',
      'WordPress Solutions',
      'Mobile-First Responsive Design',
      'SEO-Friendly Architecture',
      'Performance Optimization',
      'Conversion-Focused Layouts',
    ],
    color: 'from-lavender-500 to-lavender-600',
    bg: 'bg-lavender-50',
    border: 'border-lavender-100/60',
  },
  {
    icon: TrendingUp,
    title: 'SEO & Search Visibility',
    subtitle: 'Get Found by Your Ideal Customers',
    description:
      'Search engine optimization that drives organic traffic and improves your visibility on Google. I implement technical SEO, on-page optimization, and content strategies that help you rank higher and attract qualified visitors.',
    features: [
      'Technical SEO Audits',
      'On-Page Optimization',
      'Keyword Research & Strategy',
      'Content Optimization',
      'Local SEO',
      'Performance Tracking',
    ],
    color: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-100/60',
  },
  {
    icon: Target,
    title: 'Google Ads',
    subtitle: 'Targeted Traffic That Converts',
    description:
      'Strategic Google Ads campaigns that put your business in front of people actively searching for your services. I manage everything from keyword research to ad copywriting to bid optimization for maximum ROI.',
    features: [
      'Search Campaign Management',
      'Display & Remarketing',
      'Keyword Research',
      'Ad Copywriting',
      'Bid Optimization',
      'Conversion Tracking',
    ],
    color: 'from-mint-500 to-mint-600',
    bg: 'bg-mint-50',
    border: 'border-mint-100/60',
  },
  {
    icon: Megaphone,
    title: 'Meta Ads',
    subtitle: 'Capture Attention on Social Media',
    description:
      'Facebook and Instagram advertising that stops the scroll and drives action. I create visually compelling campaigns that target your ideal audience and turn social media users into loyal customers.',
    features: [
      'Facebook & Instagram Ads',
      'Audience Targeting',
      'Creative Ad Design',
      'A/B Testing',
      'Retargeting Campaigns',
      'Performance Analytics',
    ],
    color: 'from-lavender-500 to-sky-500',
    bg: 'bg-lavender-50',
    border: 'border-lavender-100/60',
  },
  {
    icon: Users,
    title: 'Lead Generation',
    subtitle: 'Fill Your Pipeline with Quality Leads',
    description:
      'Systematic lead generation strategies that attract, nurture, and convert prospects into paying customers. I build funnels and implement tactics that deliver a steady stream of qualified leads to your business.',
    features: [
      'Landing Page Funnels',
      'Email Capture Systems',
      'Lead Magnet Creation',
      'CRM Integration',
      'Nurture Sequences',
      'Lead Scoring',
    ],
    color: 'from-sky-500 to-lavender-500',
    bg: 'bg-sky-50',
    border: 'border-sky-100/60',
  },
  {
    icon: BarChart3,
    title: 'Social Media Marketing',
    subtitle: 'Build a Loyal Community',
    description:
      'Comprehensive social media management that builds brand awareness, engages your audience, and drives traffic to your business. From content strategy to community management, I handle it all.',
    features: [
      'Content Strategy',
      'Post Creation & Scheduling',
      'Community Management',
      'Hashtag Research',
      'Engagement Growth',
      'Analytics & Reporting',
    ],
    color: 'from-mint-500 to-sky-500',
    bg: 'bg-mint-50',
    border: 'border-mint-100/60',
  },
  {
    icon: Palette,
    title: 'Brand Positioning',
    subtitle: 'Stand Out in a Crowded Market',
    description:
      'Strategic brand positioning that differentiates your business and creates a lasting impression. I help define your brand voice, visual identity, and market positioning to attract your ideal customers.',
    features: [
      'Brand Strategy',
      'Visual Identity Direction',
      'Brand Messaging',
      'Competitive Analysis',
      'Market Positioning',
      'Brand Guidelines',
    ],
    color: 'from-lavender-500 to-mint-500',
    bg: 'bg-lavender-50',
    border: 'border-lavender-100/60',
  },
  {
    icon: Rocket,
    title: 'Business Growth Strategy',
    subtitle: 'Data-Driven Growth Plans',
    description:
      'Holistic business growth strategies that combine web development, marketing, and analytics into a cohesive plan. I analyze your current state, identify opportunities, and create a roadmap for sustainable growth.',
    features: [
      'Digital Audit & Analysis',
      'Growth Roadmap',
      'KPI Definition',
      'Competitive Research',
      'Channel Strategy',
      'ROI Optimization',
    ],
    color: 'from-sky-500 to-mint-500',
    bg: 'bg-sky-50',
    border: 'border-sky-100/60',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="gradient-blob w-[400px] h-[400px] bg-lavender-200 top-0 left-0 opacity-30" />
        <div className="gradient-blob w-[350px] h-[350px] bg-sky-200 bottom-0 right-0 opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Services
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                Everything You Need to{' '}
                <span className="text-gradient">Grow Online</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                From building your digital foundation to scaling your reach, I offer
                end-to-end services that drive real business results.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isEven = i % 2 === 0;
              return (
                <ScrollReveal key={service.title}>
                  <div
                    className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                      isEven ? '' : 'lg:direction-rtl'
                    }`}
                  >
                    <div className={isEven ? '' : 'lg:order-2'}>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${service.bg} mb-4`}
                      >
                        <Icon size={14} className="text-lavender-600" />
                        <span className="text-sm font-medium text-lavender-700">
                          {service.subtitle}
                        </span>
                      </div>
                      <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-mint-500 shrink-0"
                            />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-8">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/20 hover:shadow-lavender-500/30 transition-all hover:-translate-y-0.5"
                        >
                          Discuss This Service <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>

                    <div className={isEven ? '' : 'lg:order-1'}>
                      <div
                        className={`relative p-8 lg:p-12 rounded-3xl bg-gradient-to-br ${service.color} shadow-xl`}
                      >
                        <div className="absolute inset-0 bg-white/10 rounded-3xl" />
                        <div className="relative">
                          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                            <Icon size={32} className="text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-3">
                            {service.title}
                          </h3>
                          <p className="text-white/80 leading-relaxed">
                            {service.description}
                          </p>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {service.features.slice(0, 4).map((feature) => (
                              <span
                                key={feature}
                                className="px-3 py-1.5 rounded-lg bg-white/20 text-white text-xs font-medium"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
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
                Not Sure What You Need?{' '}
                <span className="text-gradient">Let&apos;s Talk</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every business is unique. Book a free consultation and I will help you
                identify the right services for your goals.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/25 hover:shadow-lavender-500/40 transition-all hover:-translate-y-0.5"
                >
                  Book Free Consultation
                </Link>
                <a
                  href="https://wa.me/919557213704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 text-sm font-semibold rounded-xl bg-mint-50 border border-mint-200 text-mint-700 hover:bg-mint-100 transition-all hover:-translate-y-0.5"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
