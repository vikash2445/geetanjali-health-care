'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import {
  ArrowRight, Wind, Moon, Activity,
  Heart, Stethoscope, Phone, Calendar,
  Shield, Clock, Users, Home, Award,
  Sparkles, Package, Bed, HeartPulse,
  ChevronRight, CheckCircle
} from 'lucide-react';

export default function ServicesPage() {
  const { cartCount } = useCart();
  const [activeFilter, setActiveFilter] = useState<'all' | 'equipment' | 'care'>('all');

  const services = [
    {
      id: 1,
      title: 'Rental Services',
      subtitle: 'Oxygen, Ventilator, Hospital Bed & more',
      description: 'Oxygen concentrators, Trilogy ventilator, hospital bed, syringe pump aur more — flexible daily, weekly aur monthly rental plans ke saath.',
      icon: <Package className="w-6 h-6" />,
      href: '/services/rental-services',
      image: '/images/services/oxygen-concentrator-10ltr.png',
      accent: 'bg-emerald-50 text-emerald-600',
      badge: 'Popular',
      category: 'equipment',
      features: ['Daily / Weekly / Monthly plans', 'Home delivery & setup', '24x7 technical support'],
    },
    {
      id: 2,
      title: 'Sleep Care',
      subtitle: 'Sleep Study, CPAP & BiPAP',
      description: 'Ghar par sleep study, CPAP/BiPAP therapy aur sleep apnea ka complete management — expert consultation ke saath.',
      icon: <Moon className="w-6 h-6" />,
      href: '/sleep-care',
      image: '/images/services/sleep-care.jpg',
      accent: 'bg-indigo-50 text-indigo-600',
      badge: 'Specialist',
      category: 'care',
      features: ['Home sleep study', 'Level 1/2/3 testing', 'CPAP & BiPAP therapy'],
    },
    {
      id: 3,
      title: 'Patient Monitoring',
      subtitle: 'Monitors & tracking devices',
      description: 'Advanced patient monitors aur health tracking devices, installation aur training support ke saath.',
      icon: <Activity className="w-6 h-6" />,
      href: '/services/patient-monitoring',
      image: '/images/services/patient-monitor.jpg',
      accent: 'bg-blue-50 text-blue-600',
      badge: 'ICU Grade',
      category: 'equipment',
      features: ['Multi-para monitors', 'Installation included', '24x7 support'],
    },
    {
      id: 4,
      title: 'Homecare Services',
      subtitle: 'Nursing, doctor visits & physio',
      description: 'Nursing care, doctor visits, physiotherapy aur elder care — trained professionals aapke doorstep par.',
      icon: <Heart className="w-6 h-6" />,
      href: '/services/homecare',
      image: '/images/services/homecare.jpg',
      accent: 'bg-rose-50 text-rose-600',
      badge: 'At Home',
      category: 'care',
      features: ['Certified nurses', 'Doctor visits', 'Physiotherapy'],
    },
    {
      id: 5,
      title: 'Medical Equipment',
      subtitle: 'Buy equipment & accessories',
      description: 'High quality medical equipment aur accessories — warranty aur EMI options ke saath.',
      icon: <Stethoscope className="w-6 h-6" />,
      href: '/products',
      image: '/images/services/medical-equipment.jpg',
      accent: 'bg-teal-50 text-teal-600',
      badge: 'Buy',
      category: 'equipment',
      features: ['Genuine products', 'Warranty included', 'EMI available'],
    },
    {
      id: 6,
      title: 'ICU Setup at Home',
      subtitle: 'Complete ICU at your home',
      description: 'Ventilator, monitor, hospital bed aur trained staff — complete ICU setup ghar par, 24x7 monitoring ke saath.',
      icon: <HeartPulse className="w-6 h-6" />,
      href: '/services/patient-monitoring',
      image: '/images/services/icu-setup.jpg',
      accent: 'bg-purple-50 text-purple-600',
      badge: 'Critical Care',
      category: 'care',
      features: ['Ventilator & monitor', 'Trained staff', '24x7 monitoring'],
    },
  ];

  const filteredServices = activeFilter === 'all'
    ? services
    : services.filter(s => s.category === activeFilter);

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Services', href: '/services' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="min-h-screen bg-slate-50">

        {/* ===== MODERN HERO ===== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
          <div className="absolute top-0 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-emerald-300 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4" />
                Our Services
              </span>

              <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                Complete <span className="text-emerald-400">Healthcare</span>
                <br className="hidden sm:block" /> Solutions
              </h1>

              <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Diagnosis se lekar equipment aur ongoing care tak — har zaroorat ke liye
                trusted healthcare services, aapke ghar par.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-7 sm:mt-9 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" /> ISO Certified
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-400" /> 24x7 Support
                </span>
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" /> 5000+ Patients
                </span>
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" /> 3+ Years Experience
                </span>
              </div>
            </div>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="#f8fafc" />
            </svg>
          </div>
        </section>

        {/* ===== FILTER TABS ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-2 relative z-10">
          <div className="flex justify-center">
            <div className="inline-flex bg-white rounded-2xl p-1.5 shadow-lg border border-slate-100">
              {[
                { key: 'all', label: 'All Services' },
                { key: 'equipment', label: 'Equipment' },
                { key: 'care', label: 'Care Services' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key as any)}
                  className={`px-4 sm:px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                    activeFilter === tab.key
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICES GRID ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="group relative bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 hover:border-emerald-200 transition-all duration-300 flex flex-col"
              >
                {/* Image Section */}
                <div className="relative h-48 sm:h-52 bg-gradient-to-br from-slate-50 to-emerald-50/40 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />

                  {/* Badge */}
                  {service.badge && (
                    <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] sm:text-xs font-bold shadow-sm">
                      {service.badge}
                    </span>
                  )}

                  {/* Icon Badge */}
                  <div className={`absolute top-4 left-4 w-12 h-12 rounded-2xl ${service.accent} flex items-center justify-center shadow-sm backdrop-blur-sm`}>
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-600 font-semibold mt-0.5">
                    {service.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-4 space-y-1.5">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-emerald-600 font-semibold text-sm group-hover:gap-3 transition-all inline-flex items-center gap-1.5">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty state (agar filter mein kuch na ho) */}
          {filteredServices.length === 0 && (
            <div className="text-center py-16">
              <p className="text-slate-500 text-sm">Is category mein koi service nahi hai.</p>
            </div>
          )}
        </section>

        {/* ===== MODERN CONSULTATION CTA ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl">
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-16 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-3xl" />

            <div className="relative">
              <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5 border border-white/30">
                <Calendar className="w-8 h-8" />
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Need Help Choosing the Right Service?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-50 max-w-xl mx-auto leading-relaxed">
                Free consultation book karein — hamare healthcare experts aapko sahi solution
                dhundhne mein madad karenge.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
                <Link
                  href="/assessment"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition shadow-lg text-sm sm:text-base"
                >
                  <Calendar className="w-4 h-4" /> Book Free Consultation
                </Link>
                <a
                  href="tel:+919636363197"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/15 backdrop-blur-sm text-white rounded-xl font-bold hover:bg-white/25 transition border border-white/30 text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4" /> +91 96363 63197
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-7 text-xs text-emerald-100">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> No hidden charges
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> 24x7 support
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Hindi & English support
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== MODERN FOOTER ===== */}
        <footer className="bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-5 text-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 text-base">
                    Geetanjali <span className="text-emerald-600">Health Care</span>
                  </span>
                  <p className="text-[10px] text-slate-400 -mt-0.5">Caring Beyond Treatment</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-slate-500">
                {quickLinks.slice(0, 4).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-emerald-600 transition font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
              <span>© {new Date().getFullYear()} Geetanjali Health Care. All Rights Reserved.</span>
              <div className="flex gap-5">
                <Link href="/privacy" className="hover:text-emerald-600 transition">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-emerald-600 transition">Terms &amp; Conditions</Link>
              </div>
            </div>
          </div>
        </footer>

      </main>
    </>
  );
}