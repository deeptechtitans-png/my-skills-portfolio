'use client';

import { motion } from 'framer-motion';
import {
  Search,
  Map,
  Paintbrush,
  Rocket,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import Link from 'next/link';

const steps = [
  {
    step: '01',
    title: 'Understand Your Business',
    subtitle: 'Discovery & Research',
    description:
      'I start by deeply understanding your business, goals, target audience, and competitive landscape. This foundation ensures every decision is aligned with your objectives.',
    icon: Search,
    color: 'from-lavender-500 to-lavender-600',
    features: [
      'Business Goals Analysis',
      'Target Audience Research',
      'Competitor Analysis',
      'Current Digital Audit',
      'Stakeholder Interviews',
    ],
  },
  {
    step: '02',
    title: 'Build Strategy',
    subtitle: 'Planning & Roadmap',
    description:
      'Based on insights, I craft a tailored digital growth strategy. This includes channel selection, content planning, technical architecture, and a clear timeline.',
    icon: Map,
    color: 'from-sky-500 to-sky-600',
    features: [
      'Digital Growth Strategy',
      'Channel Selection',
      'Content Calendar',
      'Technical Architecture',
      'KPI Definition',
    ],
  },
  {
    step: '03',
    title: 'Create Digital Presence',
    subtitle: 'Development & Design',
    description:
      'This is where ideas come to life. I build your website, create content, set up campaigns, and prepare all digital assets with precision and care.',
    icon: Paintbrush,
    color: 'from-mint-500 to-mint-600',
    features: [
      'Website Development',
      'Content Creation',
      'Campaign Setup',
      'Brand Asset Design',
      'SEO Implementation',
    ],
  },
  {
    step: '04',
    title: 'Launch & Optimize',
    subtitle: 'Go Live & Improve',
    description:
      'We launch with confidence. I monitor performance, run A/B tests, fix issues, and optimize every element to ensure maximum impact from day one.',
    icon: Rocket,
    color: 'from-lavender-500 to-sky-500',
    features: [
      'Performance Monitoring',
      'A/B Testing',
      'Bug Fixes & Tweaks',
      'Conversion Optimization',
      'User Feedback Loop',
    ],
  },
  {
    step: '05',
    title: 'Scale & Improve',
    subtitle: 'Growth & Expansion',
    description:
      'With a solid foundation, we scale. I analyze data, identify new opportunities, expand campaigns, and continuously improve your digital presence.',
    icon: TrendingUp,
    color: 'from-sky-500 to-mint-500',
    features: [
      'Data Analysis & Insights',
      'Opportunity Identification',
      'Campaign Scaling',
      'New Channel Testing',
      'Continuous Improvement',
    ],
  },
];

export default function ProcessPage() {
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
                Process
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                My 5-Step{' '}
                <span className="text-gradient">Growth Framework</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                A proven, systematic approach to taking your business from where it
                is to where it deserves to be.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-lavender-300 via-sky-300 to-mint-300 lg:-translate-x-1/2" />

            <div className="space-y-16 lg:space-y-24">
              {steps.map((item, i) => {
                const Icon = item.icon;
                const isLeft = i % 2 === 0;
                return (
                  <ScrollReveal key={item.step} delay={i * 0.1}>
                    <div className="relative">
                      {/* Step Number Bubble */}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="absolute left-8 lg:left-1/2 top-0 w-16 h-16 rounded-full bg-gradient-to-br from-lavender-500 to-sky-500 flex items-center justify-center shadow-lg z-10 lg:-translate-x-1/2 -translate-x-1/2"
                      >
                        <span className="text-white font-bold text-lg">
                          {item.step}
                        </span>
                      </motion.div>

                      <div
                        className={`grid lg:grid-cols-2 gap-8 lg:gap-16 pt-2 ${
                          isLeft ? '' : 'lg:direction-rtl'
                        }`}
                      >
                        <div
                          className={`pl-20 lg:pl-0 ${
                            isLeft ? 'lg:text-right lg:pr-16' : 'lg:order-2 lg:pl-16'
                          }`}
                        >
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender-50 text-lavender-700 text-xs font-medium mb-3">
                            {item.subtitle}
                          </div>
                          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                            {item.title}
                          </h2>
                          <p className="text-muted-foreground leading-relaxed mb-6">
                            {item.description}
                          </p>
                          <div className="space-y-2">
                            {item.features.map((feature) => (
                              <div
                                key={feature}
                                className={`flex items-center gap-2 text-sm ${isLeft ? 'lg:justify-end' : ''}`}
                              >
                                <span className="text-muted-foreground">
                                  {feature}
                                </span>
                                <CheckCircle2
                                  size={16}
                                  className="text-mint-500 shrink-0"
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`pl-20 lg:pl-0 ${
                            isLeft ? 'lg:order-2 lg:pl-16' : 'lg:order-1 lg:pr-16'
                          }`}
                        >
                          <div
                            className={`p-8 rounded-3xl bg-gradient-to-br ${item.color} shadow-xl`}
                          >
                            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                              <Icon size={28} className="text-white" />
                            </div>
                            <div className="text-5xl font-bold text-white/20 mb-2">
                              {item.step}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">
                              {item.title}
                            </h3>
                            <p className="text-white/80 text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Process Summary */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">
                What to <span className="text-gradient">Expect</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                title: 'Transparency',
                desc: 'Clear communication, regular updates, and honest reporting throughout the engagement.',
              },
              {
                title: 'Collaboration',
                desc: 'You are involved at every stage. Your feedback shapes the final outcome.',
              },
              {
                title: 'Results',
                desc: 'Every action is tied to a measurable outcome. No fluff, just growth.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm text-center">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-6 p-8 lg:p-12 rounded-3xl bg-white/70 backdrop-blur-xl border border-lavender-100/60 shadow-xl">
              <h2 className="text-3xl font-bold">
                Ready to Start Your{' '}
                <span className="text-gradient">Growth Journey</span>?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Let&apos;s walk through this framework together and build something
                amazing for your business.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/25 hover:shadow-lavender-500/40 transition-all hover:-translate-y-0.5"
              >
                Start Step 1 <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
