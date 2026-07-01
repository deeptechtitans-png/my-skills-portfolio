'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Megaphone,
  Palette,
  LineChart,
} from 'lucide-react';

const cards = [
  { icon: Globe, label: 'Website Development', color: 'from-lavender-400 to-lavender-500' },
  { icon: TrendingUp, label: 'SEO Growth', color: 'from-sky-400 to-sky-500' },
  { icon: Target, label: 'Google Ads', color: 'from-mint-400 to-mint-500' },
  { icon: Megaphone, label: 'Meta Ads', color: 'from-lavender-500 to-sky-500' },
  { icon: Users, label: 'Lead Generation', color: 'from-sky-500 to-lavender-500' },
  { icon: Palette, label: 'Branding', color: 'from-mint-500 to-sky-400' },
  { icon: BarChart3, label: 'Analytics', color: 'from-lavender-400 to-mint-400' },
  { icon: LineChart, label: 'Social Media Marketing', color: 'from-sky-400 to-lavender-400' },
];

export function FloatingCards() {
  return (
    <div className="relative w-full h-[500px] lg:h-[600px]">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const positions = [
          { top: '5%', left: '5%' },
          { top: '10%', right: '10%' },
          { top: '35%', left: '0%' },
          { top: '30%', right: '5%' },
          { top: '55%', left: '15%' },
          { top: '60%', right: '15%' },
          { top: '80%', left: '5%' },
          { top: '75%', right: '0%' },
        ];
        const pos = positions[i];
        const delay = i * 0.15;

        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.8 + delay,
              ease: 'easeOut',
            }}
            className="absolute"
            style={{
              ...pos,
              animation: `float ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-lavender-500/5 hover:shadow-lavender-500/15 transition-shadow duration-300 group cursor-default">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-md`}>
                <Icon size={16} className="text-white" />
              </div>
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                {card.label}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Gradient blobs */}
      <div className="gradient-blob w-72 h-72 bg-lavender-300 top-1/4 left-1/4" />
      <div className="gradient-blob w-64 h-64 bg-sky-300 top-1/3 right-1/4" />
      <div className="gradient-blob w-56 h-56 bg-mint-300 bottom-1/4 left-1/3" />
    </div>
  );
}
