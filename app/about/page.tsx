'use client';

import { motion } from 'framer-motion';
import {
  Rocket,
  Lightbulb,
  Heart,
  TrendingUp,
  BookOpen,
  Target,
  Users,
  Code2,
  Megaphone,
  Award,
  ArrowRight,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import Link from 'next/link';

const timeline = [
  {
    year: '2020',
    title: 'Started Learning Web Development',
    desc: 'Began my journey with HTML, CSS, and JavaScript, building my first websites and falling in love with coding.',
    icon: Code2,
  },
  {
    year: '2021',
    title: 'Expanded into Digital Marketing',
    desc: 'Realized that great websites need great traffic. Dived deep into SEO, Google Ads, and social media marketing.',
    icon: Megaphone,
  },
  {
    year: '2022',
    title: 'First Major Client Projects',
    desc: 'Started working with real businesses, delivering websites and campaigns that generated measurable results.',
    icon: Target,
  },
  {
    year: '2023',
    title: 'Scaled Operations & Skills',
    desc: 'Mastered React, Next.js, and advanced marketing strategies. Built a portfolio of 30+ successful projects.',
    icon: TrendingUp,
  },
  {
    year: '2024',
    title: 'Full-Stack Digital Partner',
    desc: 'Now offering complete digital growth solutions — from development to marketing to business strategy.',
    icon: Award,
  },
];

const values = [
  {
    icon: Heart,
    title: 'Integrity',
    desc: 'Honest communication, transparent pricing, and always doing what is right for the client.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Constantly exploring new tools, techniques, and strategies to stay ahead of the curve.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    desc: 'Working closely with clients as a true partner, not just a service provider.',
  },
  {
    icon: Target,
    title: 'Results',
    desc: 'Every action is measured by its impact on your business growth and success.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="gradient-blob w-[400px] h-[400px] bg-lavender-200 top-0 right-0 opacity-30" />
        <div className="gradient-blob w-[300px] h-[300px] bg-sky-200 bottom-0 left-0 opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                About Me
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                More Than a Developer.{' '}
                <span className="text-gradient">More Than a Marketer.</span>
              </h1>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Professional Bio */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-lavender-100 via-sky-50 to-mint-50 border border-lavender-100/60 shadow-xl">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-lavender-400 to-sky-500 mx-auto mb-6 flex items-center justify-center">
                        <span className="text-white text-4xl font-bold">RB</span>
                      </div>
                      <h3 className="text-xl font-semibold">Rishab Bhardwaj</h3>
                      <p className="text-muted-foreground mt-1">
                        Web Developer & Digital Marketing Expert
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-gradient-to-br from-lavender-500 to-sky-500 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">5+ Yrs</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">
                  The Person Behind the <span className="text-gradient">Brand</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  I am Rishab Bhardwaj, a passionate Web Developer and Digital
                  Marketing Expert based in India. Over the past 5+ years, I have
                  helped businesses of all sizes establish a strong online presence,
                  attract qualified leads, and achieve sustainable growth.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  What sets me apart is my dual expertise. I do not just build
                  beautiful websites — I build websites that convert. I do not just
                  run ads — I run campaigns that deliver ROI. My approach combines
                  technical excellence with marketing intelligence.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When I am not coding or optimizing campaigns, you will find me
                  exploring new technologies, learning about consumer psychology,
                  or helping fellow entrepreneurs navigate the digital landscape.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="px-4 py-2 rounded-full bg-lavender-50 text-lavender-700 text-sm font-medium border border-lavender-100">
                    Web Development
                  </span>
                  <span className="px-4 py-2 rounded-full bg-sky-50 text-sky-700 text-sm font-medium border border-sky-100">
                    Digital Marketing
                  </span>
                  <span className="px-4 py-2 rounded-full bg-mint-50 text-mint-700 text-sm font-medium border border-mint-100">
                    Business Strategy
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="p-8 rounded-3xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lavender-100 to-sky-100 flex items-center justify-center mb-6">
                  <Rocket size={26} className="text-lavender-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">My Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower businesses with the digital tools and strategies they
                  need to thrive in the modern economy. I believe every business,
                  regardless of size, deserves a powerful online presence that drives
                  real results. My mission is to make premium digital growth
                  accessible, actionable, and effective.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="p-8 rounded-3xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-100 to-mint-100 flex items-center justify-center mb-6">
                  <Lightbulb size={26} className="text-sky-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">My Approach</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I take a holistic approach to digital growth. Rather than treating
                  websites, marketing, and strategy as separate silos, I integrate
                  them into a cohesive system. Every website I build is optimized for
                  conversions. Every campaign I run is aligned with business goals.
                  Every strategy I create is tailored to your unique context.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Values
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                What I <span className="text-gradient">Stand For</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={i * 0.1}>
                  <div className="p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center h-full">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-lavender-100 to-sky-100 flex items-center justify-center mx-auto mb-4">
                      <Icon size={22} className="text-lavender-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Mindset */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="space-y-6">
                <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                  Mindset
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Growth is a <span className="text-gradient">Mindset</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  I believe that growth — both personal and professional — comes from
                  a commitment to continuous improvement. Every project is an
                  opportunity to learn. Every challenge is a chance to innovate. Every
                  client relationship is a partnership in mutual success.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This growth mindset drives me to stay at the forefront of web
                  technologies and marketing trends. I do not settle for "good
                  enough" — I strive for excellence in every line of code and every
                  campaign strategy.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Continuous Learning', 'Adaptability', 'Resilience', 'Excellence'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-full bg-lavender-50 text-lavender-700 text-sm font-medium border border-lavender-100"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white border border-lavender-100/60 shadow-sm">
                      <BookOpen size={20} className="text-lavender-500 mb-2" />
                      <div className="text-2xl font-bold">50+</div>
                      <div className="text-sm text-muted-foreground">
                        Courses Completed
                      </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-lavender-100/60 shadow-sm">
                      <Code2 size={20} className="text-sky-500 mb-2" />
                      <div className="text-2xl font-bold">10K+</div>
                      <div className="text-sm text-muted-foreground">
                        Hours of Coding
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="p-5 rounded-2xl bg-white border border-lavender-100/60 shadow-sm">
                      <TrendingUp size={20} className="text-mint-500 mb-2" />
                      <div className="text-2xl font-bold">30+</div>
                      <div className="text-sm text-muted-foreground">
                        Clients Served
                      </div>
                    </div>
                    <div className="p-5 rounded-2xl bg-white border border-lavender-100/60 shadow-sm">
                      <Award size={20} className="text-lavender-500 mb-2" />
                      <div className="text-2xl font-bold">5+</div>
                      <div className="text-sm text-muted-foreground">
                        Years Experience
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Learning Journey / Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Journey
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                My <span className="text-gradient">Experience Timeline</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-lavender-300 via-sky-300 to-mint-300" />

            <div className="space-y-12">
              {timeline.map((item, i) => {
                const Icon = item.icon;
                const isLeft = i % 2 === 0;
                return (
                  <ScrollReveal key={item.year} delay={i * 0.1}>
                    <div
                      className={`relative flex items-center ${
                        isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      } flex-col lg:gap-8 gap-4`}
                    >
                      <div
                        className={`flex-1 ${isLeft ? 'lg:text-right' : 'lg:text-left'} text-left w-full pl-12 lg:pl-0`}
                      >
                        <div className="p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 inline-block w-full lg:w-auto">
                          <div className="text-sm font-medium text-lavender-600 mb-1">
                            {item.year}
                          </div>
                          <h3 className="text-lg font-semibold mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <div className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-lavender-500 to-sky-500 flex items-center justify-center shadow-md z-10">
                        <Icon size={14} className="text-white" />
                      </div>

                      <div className="flex-1 hidden lg:block" />
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-6 p-8 lg:p-12 rounded-3xl bg-white/70 backdrop-blur-xl border border-lavender-100/60 shadow-xl">
              <h2 className="text-3xl font-bold">
                Let&apos;s Build Something{' '}
                <span className="text-gradient">Great Together</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Now that you know me, let&apos;s discuss how I can help your business
                grow.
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
