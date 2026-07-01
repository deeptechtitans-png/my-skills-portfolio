'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  TrendingUp,
  Layers,
  ChevronRight,
  Star,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const skillCategories = [
  {
    id: 'development',
    title: 'Development',
    icon: Code2,
    color: 'from-lavender-500 to-lavender-600',
    bg: 'bg-lavender-50',
    border: 'border-lavender-200',
    text: 'text-lavender-700',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 86 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'WordPress', level: 80 },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    icon: TrendingUp,
    color: 'from-sky-500 to-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-700',
    skills: [
      { name: 'SEO', level: 90 },
      { name: 'Google Ads', level: 88 },
      { name: 'Meta Ads', level: 85 },
      { name: 'Social Media Marketing', level: 87 },
      { name: 'Lead Generation', level: 86 },
      { name: 'Analytics', level: 84 },
      { name: 'Conversion Optimization', level: 82 },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    icon: Layers,
    color: 'from-mint-500 to-mint-600',
    bg: 'bg-mint-50',
    border: 'border-mint-200',
    text: 'text-mint-700',
    skills: [
      { name: 'Canva', level: 90 },
      { name: 'UI Inspiration', level: 85 },
      { name: 'Brand Direction', level: 82 },
    ],
  },
];

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('development');
  const activeData = skillCategories.find((c) => c.id === activeCategory)!;
  const ActiveIcon = activeData.icon;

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
                Skills
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                My Digital <span className="text-gradient">Skill Stack</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                A blend of technical development expertise and marketing mastery,
                designed to deliver complete digital solutions.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Skills */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                        : 'bg-white border border-lavender-100 text-muted-foreground hover:border-lavender-200 hover:text-foreground'
                    }`}
                  >
                    <Icon size={18} />
                    {category.title}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Skills Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left: Category Info */}
                <div className="lg:col-span-1">
                  <div
                    className={`p-8 rounded-3xl bg-gradient-to-br ${activeData.color} shadow-xl h-full`}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                      <ActiveIcon size={32} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                      {activeData.title}
                    </h2>
                    <p className="text-white/80 leading-relaxed">
                      {activeData.id === 'development' &&
                        'Building fast, modern, and scalable web applications with cutting-edge technologies.'}
                      {activeData.id === 'marketing' &&
                        'Driving growth through data-driven marketing strategies and paid advertising expertise.'}
                      {activeData.id === 'design' &&
                        'Creating visually appealing and brand-consistent designs that resonate with audiences.'}
                    </p>
                    <div className="mt-6 pt-6 border-t border-white/20">
                      <div className="flex items-center gap-2 text-white/90">
                        <Star size={16} className="text-yellow-300" />
                        <span className="text-sm font-medium">
                          {activeData.skills.length} Skills
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Skill Bars */}
                <div className="lg:col-span-2">
                  <div className="p-8 rounded-3xl bg-white border border-lavender-100/60 shadow-sm">
                    <h3 className="text-xl font-semibold mb-8">
                      {activeData.title} Skills
                    </h3>
                    <div className="space-y-6">
                      {activeData.skills.map((skill, i) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08, duration: 0.4 }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">
                              {skill.name}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{
                                delay: i * 0.08 + 0.2,
                                duration: 0.8,
                                ease: 'easeOut',
                              }}
                              className={`h-full rounded-full bg-gradient-to-r ${activeData.color}`}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Skill Cards Grid */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">
                All <span className="text-gradient">Technologies</span> & Tools
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCategories.flatMap((cat) =>
              cat.skills.map((skill, i) => (
                <ScrollReveal key={skill.name} delay={i * 0.03}>
                  <div className="group p-4 rounded-xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-3">
                    <ChevronRight
                      size={16}
                      className="text-lavender-400 group-hover:text-lavender-600 transition-colors"
                    />
                    <span className="font-medium text-sm">{skill.name}</span>
                    <div className="ml-auto">
                      <div
                        className={`w-8 h-1.5 rounded-full bg-gray-100 overflow-hidden`}
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
