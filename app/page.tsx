'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  Layers,
  Sparkles,
  Target,
  MessageSquare,
  Globe,
  Award,
  Clock,
  HeartHandshake,
  Megaphone,
} from 'lucide-react';
import { FloatingCards } from '@/components/floating-cards';
import { ScrollReveal } from '@/components/scroll-reveal';
import { AnimatedCounter } from '@/components/animated-counter';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 lg:pt-0 overflow-hidden">
        <div className="gradient-blob w-[500px] h-[500px] bg-lavender-200 top-0 left-0 opacity-40" />
        <div className="gradient-blob w-[400px] h-[400px] bg-sky-200 top-20 right-0 opacity-30" />
        <div className="gradient-blob w-[350px] h-[350px] bg-mint-200 bottom-0 left-1/3 opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-16 lg:py-0">
            {/* Left Side */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lavender-50 border border-lavender-100"
              >
                <Sparkles size={14} className="text-lavender-500" />
                <span className="text-sm font-medium text-lavender-700">
                  Your Digital Growth Partner
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
              >
                Your Website, Marketing &{' '}
                <span className="text-gradient">Growth</span> — All in One Place.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg text-muted-foreground leading-relaxed max-w-xl"
              >
                I help businesses build powerful websites, improve online
                visibility, run growth-focused campaigns, and convert visitors
                into real customers.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href="/contact"
                  className="px-6 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/25 hover:shadow-lavender-500/40 transition-all hover:-translate-y-0.5"
                >
                  Hire Me
                </Link>
                <Link
                  href="/services"
                  className="px-6 py-3 text-sm font-semibold rounded-xl bg-white border border-lavender-200 text-foreground shadow-sm hover:shadow-md hover:border-lavender-300 transition-all hover:-translate-y-0.5"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 text-sm font-semibold rounded-xl bg-mint-50 border border-mint-200 text-mint-700 hover:bg-mint-100 transition-all hover:-translate-y-0.5"
                >
                  Book Free Consultation
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex items-center gap-6 pt-4"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">
                    <AnimatedCounter end={50} suffix="+" />
                  </div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
                <div className="w-px h-10 bg-lavender-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">
                    <AnimatedCounter end={30} suffix="+" />
                  </div>
                  <div className="text-xs text-muted-foreground">Clients</div>
                </div>
                <div className="w-px h-10 bg-lavender-200" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient">
                    <AnimatedCounter end={5} suffix="+" />
                  </div>
                  <div className="text-xs text-muted-foreground">Years</div>
                </div>
              </motion.div>
            </div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <FloatingCards />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Short Introduction */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Building Digital Success,{' '}
                <span className="text-gradient">One Business at a Time</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am Rishab Bhardwaj, a Web Developer and Digital Marketing
                Expert with a passion for helping businesses thrive online. From
                crafting high-converting websites to running data-driven
                marketing campaigns, I bring a complete digital growth solution
                to the table.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                {[
                  'Web Development',
                  'SEO Optimization',
                  'Paid Advertising',
                  'Lead Generation',
                  'Brand Strategy',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-lavender-50 text-lavender-700 text-sm font-medium border border-lavender-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 lg:py-28 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Services
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                Everything You Need to <span className="text-gradient">Grow</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: 'Website Development',
                desc: 'High-performance, conversion-optimized websites built with modern technologies.',
                color: 'bg-lavender-50 text-lavender-600',
              },
              {
                icon: TrendingUp,
                title: 'SEO & Search Visibility',
                desc: 'Rank higher on Google and get discovered by your ideal customers.',
                color: 'bg-sky-50 text-sky-600',
              },
              {
                icon: Target,
                title: 'Google Ads',
                desc: 'Targeted PPC campaigns that bring qualified leads at the right cost.',
                color: 'bg-mint-50 text-mint-600',
              },
              {
                icon: Megaphone,
                title: 'Meta Ads',
                desc: 'Facebook & Instagram advertising that captures attention and drives action.',
                color: 'bg-lavender-50 text-lavender-600',
              },
              {
                icon: Users,
                title: 'Lead Generation',
                desc: 'Systematic funnels and strategies to fill your pipeline with quality leads.',
                color: 'bg-sky-50 text-sky-600',
              },
              {
                icon: BarChart3,
                title: 'Social Media Marketing',
                desc: 'Engaging content and community management that builds brand loyalty.',
                color: 'bg-mint-50 text-mint-600',
              },
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.title} delay={i * 0.1}>
                  <Link href="/services">
                    <div className="group p-6 rounded-2xl bg-white border border-lavender-100/60 hover:border-lavender-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                      <div
                        className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon size={22} />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex items-center gap-1 mt-4 text-sm font-medium text-lavender-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn more <ArrowRight size={14} />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Why Me
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                Why Partner With <span className="text-gradient">Me?</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: 'Full-Stack Digital',
                desc: 'Development + marketing under one roof. No need to hire multiple people.',
              },
              {
                icon: Target,
                title: 'Growth-Focused',
                desc: 'Every decision is backed by data and aimed at measurable business growth.',
              },
              {
                icon: Clock,
                title: 'Fast Delivery',
                desc: 'Agile workflows and clear communication ensure projects move quickly.',
              },
              {
                icon: HeartHandshake,
                title: 'Long-Term Partner',
                desc: 'I invest in your success and build relationships, not just deliverables.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={i * 0.1}>
                  <div className="text-center p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lavender-100 to-sky-100 flex items-center justify-center mx-auto mb-4">
                      <Icon size={24} className="text-lavender-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital Skill Stack Preview */}
      <section className="py-20 lg:py-28 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Skills
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                My Digital <span className="text-gradient">Skill Stack</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Development',
                icon: Code2,
                skills: [
                  'HTML',
                  'CSS',
                  'JavaScript',
                  'TypeScript',
                  'React',
                  'Next.js',
                  'Tailwind CSS',
                  'WordPress',
                ],
                color: 'from-lavender-500 to-lavender-600',
                bg: 'bg-lavender-50',
              },
              {
                title: 'Marketing',
                icon: TrendingUp,
                skills: [
                  'SEO',
                  'Google Ads',
                  'Meta Ads',
                  'Social Media Marketing',
                  'Lead Generation',
                  'Analytics',
                  'Conversion Optimization',
                ],
                color: 'from-sky-500 to-sky-600',
                bg: 'bg-sky-50',
              },
              {
                title: 'Design',
                icon: Layers,
                skills: ['Canva', 'UI Inspiration', 'Brand Direction'],
                color: 'from-mint-500 to-mint-600',
                bg: 'bg-mint-50',
              },
            ].map((category, i) => {
              const Icon = category.icon;
              return (
                <ScrollReveal key={category.title} delay={i * 0.15}>
                  <div className="p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">
                      {category.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`px-3 py-1.5 rounded-lg ${category.bg} text-sm font-medium text-foreground`}
                        >
                          {skill}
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

      {/* Growth Process Preview */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Process
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                My 5-Step <span className="text-gradient">Growth Framework</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                step: '01',
                title: 'Understand',
                desc: 'Deep dive into your business, goals, and audience.',
              },
              {
                step: '02',
                title: 'Strategy',
                desc: 'Build a tailored digital growth roadmap.',
              },
              {
                step: '03',
                title: 'Create',
                desc: 'Develop your website, content, and campaigns.',
              },
              {
                step: '04',
                title: 'Launch',
                desc: 'Go live with optimized, tested solutions.',
              },
              {
                step: '05',
                title: 'Scale',
                desc: 'Analyze, improve, and grow continuously.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="relative p-6 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-lg transition-all duration-300 group h-full">
                  <div className="text-4xl font-bold text-gradient opacity-20 group-hover:opacity-40 transition-opacity mb-3">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 lg:py-28 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-lavender-600 uppercase tracking-wider">
                Trust
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-2">
                Built on <span className="text-gradient">Results</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: 'Quality First',
                desc: 'Every project meets high standards of design, performance, and usability.',
              },
              {
                icon: MessageSquare,
                title: 'Clear Communication',
                desc: 'Regular updates, transparent reporting, and honest feedback always.',
              },
              {
                icon: CheckCircle2,
                title: 'On-Time Delivery',
                desc: 'Deadlines are commitments. Your project ships when promised.',
              },
              {
                icon: BarChart3,
                title: 'Data-Driven',
                desc: 'Decisions backed by analytics, not guesswork.',
              },
              {
                icon: HeartHandshake,
                title: 'Client Success',
                desc: 'Your growth is my success metric. I celebrate your wins.',
              },
              {
                icon: Sparkles,
                title: 'Continuous Learning',
                desc: 'Staying updated with the latest trends and technologies.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={i * 0.1}>
                  <div className="flex gap-4 p-5 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lavender-100 to-sky-100 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-lavender-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="gradient-blob w-[400px] h-[400px] bg-lavender-200 top-0 left-1/4 opacity-30" />
        <div className="gradient-blob w-[350px] h-[350px] bg-sky-200 bottom-0 right-1/4 opacity-25" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center space-y-8 p-8 lg:p-12 rounded-3xl bg-white/70 backdrop-blur-xl border border-lavender-100/60 shadow-xl">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Ready to <span className="text-gradient">Grow</span> Your
                Business?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Let&apos;s discuss how I can help you build a powerful digital
                presence, attract more customers, and scale your business.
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
