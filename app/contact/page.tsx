'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MessageCircle,
  Linkedin,
  Github,
  Send,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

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
                Contact
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                Let&apos;s Build Your{' '}
                <span className="text-gradient">Digital Presence</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-6 leading-relaxed">
                Ready to grow? Reach out and let&apos;s discuss how I can help your
                business thrive online.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Contact Info */}
            <ScrollReveal direction="left">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Whether you have a project in mind, want to discuss your digital
                    growth strategy, or just want to say hello — I am here to help.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href="mailto:deeptechtitans@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-lavender-50 flex items-center justify-center group-hover:bg-lavender-100 transition-colors">
                      <Mail size={20} className="text-lavender-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Email</div>
                      <div className="font-medium">deeptechtitans@gmail.com</div>
                    </div>
                  </a>

                  <a
                    href="tel:+917986990573"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-colors">
                      <Phone size={20} className="text-sky-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Phone</div>
                      <div className="font-medium">+91 7986990573</div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/919557213704"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-mint-50 flex items-center justify-center group-hover:bg-mint-100 transition-colors">
                      <MessageCircle size={20} className="text-mint-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">WhatsApp</div>
                      <div className="font-medium">+91 9557213704</div>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/rishab-bhardwaj-894141373/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-lavender-50 flex items-center justify-center group-hover:bg-lavender-100 transition-colors">
                      <Linkedin size={20} className="text-lavender-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">LinkedIn</div>
                      <div className="font-medium">Rishab Bhardwaj</div>
                    </div>
                  </a>

                  <a
                    href="https://github.com/deeptechtitans-png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-lavender-100/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center group-hover:bg-sky-100 transition-colors">
                      <Github size={20} className="text-sky-600" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">GitHub</div>
                      <div className="font-medium">deeptechtitans-png</div>
                    </div>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Contact Form */}
            <ScrollReveal direction="right">
              <div className="p-8 rounded-3xl bg-white border border-lavender-100/60 shadow-lg">
                <h3 className="text-xl font-bold mb-6">Send a Message</h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-mint-50 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={32} className="text-mint-500" />
                    </div>
                    <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. I will get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-lavender-100 bg-white focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-lavender-300 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-lavender-100 bg-white focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-lavender-300 transition-all"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-lavender-100 bg-white focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-lavender-300 transition-all"
                          placeholder="+91 ..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Service Interest
                        </label>
                        <select
                          name="service"
                          value={formState.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-lavender-100 bg-white focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-lavender-300 transition-all"
                        >
                          <option value="">Select a service</option>
                          <option value="website">Website Development</option>
                          <option value="seo">SEO & Search Visibility</option>
                          <option value="google-ads">Google Ads</option>
                          <option value="meta-ads">Meta Ads</option>
                          <option value="lead-gen">Lead Generation</option>
                          <option value="social">Social Media Marketing</option>
                          <option value="branding">Brand Positioning</option>
                          <option value="strategy">Business Growth Strategy</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-lavender-100 bg-white focus:outline-none focus:ring-2 focus:ring-lavender-300 focus:border-lavender-300 transition-all resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-lavender-500 to-sky-500 text-white shadow-lg shadow-lavender-500/20 hover:shadow-lavender-500/30 transition-all hover:-translate-y-0.5"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Cards */}
      <section className="py-16 lg:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <ScrollReveal>
              <a
                href="https://wa.me/919557213704"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-8 rounded-3xl bg-gradient-to-br from-mint-500 to-mint-600 shadow-xl text-center hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Chat on WhatsApp
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  Quick questions? Message me directly.
                </p>
                <div className="inline-flex items-center gap-2 text-white font-medium text-sm">
                  Start Chat <ArrowRight size={14} />
                </div>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-8 rounded-3xl bg-gradient-to-br from-lavender-500 to-sky-500 shadow-xl text-center hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <MapPin size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Book Consultation
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  Schedule a free 30-minute strategy call.
                </p>
                <div className="inline-flex items-center gap-2 text-white font-medium text-sm">
                  Book Now <ArrowRight size={14} />
                </div>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
