'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import {
  Phone, Mail, MapPin, Clock, Home, Heart, Moon, Wind,
  Activity, HeartPulse, ArrowRight, Star, ShieldCheck,
  Stethoscope, Truck, BadgeCheck, Headset, Calendar,
  Quote, ChevronRight, Ambulance, Users, Award,
  Sparkles, X, Package, MessageCircle, CheckCircle
} from 'lucide-react';

export default function HomePage() {
  const { cartCount } = useCart();
  const [showExpertModal, setShowExpertModal] = useState(false);

  const services = [
    {
      id: 1,
      title: 'Rental Services',
      subtitle: 'Oxygen, Ventilator, Hospital Bed',
      description: 'Oxygen concentrator, Trilogy ventilator, hospital bed, syringe pump — flexible rental plans.',
      icon: <Package className="w-7 h-7" />,
      href: '/services/rental-services',
      accent: 'bg-emerald-50 text-emerald-600',
      badge: 'Popular',
    },
    {
      id: 2,
      title: 'Sleep Care & Sleep Study',
      subtitle: 'Sleep Apnea Diagnosis',
      description: 'Ghar par sleep study, CPAP/BiPAP therapy aur sleep apnea ka complete treatment.',
      icon: <Moon className="w-7 h-7" />,
      href: '/sleep-care',
      accent: 'bg-indigo-50 text-indigo-600',
      badge: 'Specialist',
    },
    {
      id: 3,
      title: 'ICU Setup at Home',
      subtitle: 'Complete ICU at Home',
      description: 'Ventilator, monitor, hospital bed aur trained staff — 24x7 monitoring ke saath.',
      icon: <HeartPulse className="w-7 h-7" />,
      href: '/services/patient-monitoring',
      accent: 'bg-rose-50 text-rose-600',
      badge: 'Critical Care',
    },
    {
      id: 4,
      title: 'Patient Monitoring',
      subtitle: 'Monitors & Tracking Devices',
      description: 'Advanced patient monitors aur health tracking devices, installation support ke saath.',
      icon: <Activity className="w-7 h-7" />,
      href: '/services/patient-monitoring',
      accent: 'bg-purple-50 text-purple-600',
    },
    {
      id: 5,
      title: 'Homecare Services',
      subtitle: 'Nursing & Doctor Visits',
      description: 'Nursing care, doctor visits, physiotherapy aur elder care aapke doorstep par.',
      icon: <Heart className="w-7 h-7" />,
      href: '/services/homecare',
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      id: 6,
      title: 'Buy Medical Equipment',
      subtitle: 'Warranty & EMI Options',
      description: 'High quality medical equipment aur accessories — warranty aur EMI ke saath.',
      icon: <Stethoscope className="w-7 h-7" />,
      href: '/products',
      accent: 'bg-sky-50 text-sky-600',
    },
  ];

  const whyUs = [
    { icon: <ShieldCheck className="w-6 h-6" />, title: 'Certified Equipment', desc: 'Top brands ke genuine devices.' },
    { icon: <Headset className="w-6 h-6" />, title: '24x7 Support', desc: 'Technical aur clinical assistance.' },
    { icon: <Truck className="w-6 h-6" />, title: 'Same-Day Delivery', desc: 'Fast delivery aur installation.' },
    { icon: <Stethoscope className="w-6 h-6" />, title: 'Doctor Supervised', desc: 'Qualified physicians dwara review.' },
  ];

  const steps = [
    { step: '01', title: 'Book Consultation', desc: 'Call karein ya online book karein.' },
    { step: '02', title: 'Get Assessment', desc: 'Doctor evaluation aur zaroorat par sleep study.' },
    { step: '03', title: 'Equipment Delivered', desc: 'Device delivered aur set up by technicians.' },
    { step: '04', title: 'Ongoing Care', desc: '24x7 support aur therapy monitoring.' },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CPAP Patient, Delhi',
      quote: 'Same day CPAP machine deliver hui aur sab kuch guide kiya. Sleep quality bahut improve ho gayi.',
      rating: 5,
    },
    {
      name: 'Sunita Sharma',
      role: 'Home ICU Care',
      quote: 'Mere father ke liye ghar par complete ICU setup kiya. Nurses caring the aur support 24x7 tha.',
      rating: 5,
    },
    {
      name: 'Amit Verma',
      role: 'Oxygen Therapy Patient',
      quote: 'Oxygen concentrator kuch ghanton mein aa gaya aur rental plan bhi affordable tha.',
      rating: 5,
    },
  ];

  const stats = [
    { value: '5000+', label: 'Patients Served' },
    { value: '24x7', label: 'Support Available' },
    { value: '50+', label: 'Healthcare Solutions' },
    { value: '3+', label: 'Years of Experience' },
  ];

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Services', href: '/services' },
    { label: 'Sleep Care', href: '/sleep-care' },
    { label: 'About Us', href: '/about' },
  ];

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="min-h-screen bg-white overflow-x-hidden">

        {/* ===== TOP INFO STRIP ===== */}
        <div className="bg-slate-900 text-slate-300 text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 sm:gap-5">
              <a href="tel:+919636363197" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>+91 96363 63197</span>
              </a>
              <a href="mailto:geetanjalihealthcare16@gmail.com" className="hidden sm:flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden md:inline">geetanjalihealthcare16@gmail.com</span>
                <span className="md:hidden">Email Us</span>
              </a>
            </div>
            <span className="hidden lg:flex items-center gap-1.5 text-emerald-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              Jaipur &amp; all Rajasthan
            </span>
          </div>
        </div>

        {/* ===== HERO SECTION ===== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60">
          <div className="absolute top-20 -right-32 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-100/50 rounded-full blur-3xl" />
          <div className="absolute bottom-10 -left-32 w-56 sm:w-80 h-56 sm:h-80 bg-indigo-100/40 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

              <div className="text-center lg:text-left">
                <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-100/80 text-emerald-700 font-semibold text-xs sm:text-sm">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Respiratory &amp; Home Healthcare Specialists
                </span>

                <h1 className="mt-5 sm:mt-6 text-3xl sm:text-4xl lg:text-6xl font-bold leading-[1.15] sm:leading-[1.1] text-slate-900 tracking-tight">
                  Quality Healthcare,{' '}
                  <span className="text-emerald-600">Aapke Ghar Tak</span>
                </h1>

                <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Oxygen concentrator, hospital bed, ventilator, sleep study — sab kuch rent ya buy karein,
                  ghar par delivery aur 24x7 support ke saath.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-7 sm:mt-9 justify-center lg:justify-start">
                  <a
                    href="tel:+919636363197"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 text-sm sm:text-base"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href="https://wa.me/919636363197"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#25D366] text-white rounded-xl font-semibold hover:bg-[#1da851] transition text-sm sm:text-base"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-3 mt-6 sm:mt-9 text-xs sm:text-sm text-slate-600">
                  <span className="flex items-center gap-1.5 sm:gap-2">
                    <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> ISO Certified
                  </span>
                  <span className="flex items-center gap-1.5 sm:gap-2">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400" /> 4.9 Rating
                  </span>
                  <span className="flex items-center gap-1.5 sm:gap-2">
                    <Ambulance className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> Same-Day Delivery
                  </span>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0">
                <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-tr from-emerald-200/60 to-indigo-100/60 rounded-[2rem] sm:rounded-[2.5rem] rotate-2" />
                <Image
                  src="/images/hero-healthcare.jpg"
                  alt="Healthcare professional at home"
                  width={700}
                  height={700}
                  className="relative rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl w-full h-auto object-cover"
                  priority
                />

                <a href="tel:+919636363197" className="absolute -bottom-5 sm:-bottom-7 left-2 sm:-left-8 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2 sm:gap-3 hover:shadow-2xl hover:border-emerald-300 transition-all">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-rose-100 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs text-slate-400 font-medium">Emergency? Call</p>
                    <p className="font-bold text-slate-900 text-sm sm:text-base">+91 96363 63197</p>
                  </div>
                </a>

                <div className="absolute -top-3 sm:-top-5 right-2 sm:-right-6 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-xl border border-slate-100">
                  <div className="flex items-center gap-0.5 sm:gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">500+ families</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ===== QUICK ACTIONS ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-2 mb-10 sm:mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <a
              href="tel:+919636363197"
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 hover:shadow-lg hover:border-emerald-200 transition"
            >
              <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Call for booking</p>
                <p className="font-bold text-slate-900 text-sm">+91 96363 63197</p>
              </div>
            </a>

            <a
              href="https://wa.me/919636363197"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 hover:shadow-lg hover:border-emerald-200 transition"
            >
              <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">WhatsApp par book karein</p>
                <p className="font-bold text-slate-900 text-sm">Chat Now</p>
              </div>
            </a>

            <Link
              href="/services/rental-services"
              className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 hover:shadow-lg hover:border-emerald-200 transition"
            >
              <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Equipment on rent</p>
                <p className="font-bold text-slate-900 text-sm">View Rental Plans</p>
              </div>
            </Link>
          </div>
        </section>

        {/* ===== SERVICES SECTION ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center mb-8 sm:mb-10">
            <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-semibold">
              Our Services
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-3 sm:mt-4 tracking-tight">
              Aapki Zaroorat ke <span className="text-emerald-600">Services</span>
            </h2>
            <p className="text-slate-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
              Diagnosis se equipment tak aur ongoing care tak — sab kuch ghar par.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="group relative bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {service.badge && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                    {service.badge}
                  </span>
                )}
                <div className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${service.accent} flex items-center justify-center group-hover:scale-110 transition`}>
                  {service.icon}
                </div>
                <h3 className="relative text-base sm:text-lg font-bold text-slate-900 mt-4">{service.title}</h3>
                <p className="text-xs sm:text-sm text-emerald-600 font-semibold mt-0.5">{service.subtitle}</p>
                <p className="relative text-slate-500 text-sm mt-2 leading-relaxed">{service.description}</p>
                <span className="relative inline-flex items-center gap-1.5 text-emerald-600 font-semibold text-sm mt-4 group-hover:gap-3 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== WHY CHOOSE US ===== */}
        <section className="bg-slate-50 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-2 text-center lg:text-left">
                <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-semibold">
                  Why Geetanjali
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-3 sm:mt-4 tracking-tight">
                  Bharosa, <span className="text-emerald-600">Care</span> aur Support
                </h2>
                <p className="text-slate-500 mt-3 sm:mt-4 leading-relaxed text-sm sm:text-base">
                  Hum medical-grade equipment ko compassionate service ke saath jodte hain,
                  taaki aapke loved ones ko ghar par hi hospital-quality care mile.
                </p>
                <div className="mt-6 sm:mt-8">
                  <button
                    onClick={() => setShowExpertModal(true)}
                    className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition text-sm sm:text-base"
                  >
                    Talk to an Expert <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4 sm:gap-5">
                {whyUs.map((item, i) => (
                  <div key={i} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 hover:shadow-lg transition flex gap-3 sm:gap-4">
                    <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                      <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="text-center mb-8 sm:mb-10">
            <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs sm:text-sm font-semibold">
              Simple Process
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-3 sm:mt-4 tracking-tight">
              Ghar Par Care Lena <span className="text-emerald-600">Easy Hai</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {steps.map((item, i) => (
              <div key={i} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-0.5 bg-gradient-to-r from-emerald-300 to-emerald-100" />
                )}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-white border-2 border-emerald-200 rounded-2xl rotate-45 flex items-center justify-center shadow-sm">
                  <span className="-rotate-45 font-bold text-emerald-600 text-base sm:text-lg">{item.step}</span>
                </div>
                <h3 className="font-bold text-slate-900 mt-4 sm:mt-6 text-sm sm:text-base">{item.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1 sm:mt-2 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="bg-slate-900 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-10">
              <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-semibold">
                Patient Stories
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-3 sm:mt-4 tracking-tight">
                Families Who <span className="text-emerald-400">Trust Us</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 sm:p-7 hover:border-emerald-500/40 transition">
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-500/60" />
                  <p className="text-slate-300 mt-3 sm:mt-4 leading-relaxed text-sm">"{t.quote}"</p>
                  <div className="flex items-center gap-0.5 sm:gap-1 mt-4 sm:mt-5">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-slate-700/60">
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl">
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Aaj Hi Apne Ghar Par Care Shuru Karein
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-100 max-w-xl mx-auto">
                Free consultation ke liye call karein ya WhatsApp karein — hum aapki madad karenge.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
                <a
                  href="tel:+919636363197"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition shadow-lg text-sm sm:text-base"
                >
                  <Phone className="w-4 h-4" /> +91 96363 63197
                </a>
                <a
                  href="https://wa.me/919636363197"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/15 backdrop-blur-sm text-white rounded-xl font-bold hover:bg-white/25 transition border border-white/30 text-sm sm:text-base"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

              <div className="sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                    <HeartPulse className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Geetanjali <span className="text-emerald-400">Health Care</span>
                  </h3>
                </div>
                <p className="text-sm mt-4 leading-relaxed max-w-xs">
                  Quality healthcare services delivered to your home with compassion,
                  professionalism and trust — 24 hours a day, 7 days a week.
                </p>
                <div className="flex items-center gap-2 mt-4 sm:mt-5 text-amber-400 text-sm">
                  <Award className="w-4 h-4" /> Trusted since 2025
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 sm:mb-5">Quick Links</h4>
                <ul className="space-y-2.5 sm:space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm hover:text-emerald-400 transition flex items-center gap-2 group">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-500 group-hover:translate-x-0.5 transition" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 sm:mb-5">Our Services</h4>
                <ul className="space-y-2.5 sm:space-y-3 text-sm">
                  {[
                    { label: 'Rental Services', href: '/services/rental-services' },
                    { label: 'Sleep Care', href: '/sleep-care' },
                    { label: 'Patient Monitoring', href: '/services/patient-monitoring' },
                    { label: 'ICU Setup at Home', href: '/services/patient-monitoring' },
                    { label: 'Homecare & Nursing', href: '/services/homecare' },
                  ].map((s) => (
                    <li key={s.label}>
                      <Link href={s.href} className="hover:text-emerald-400 transition flex items-center gap-2 group">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-500 group-hover:translate-x-0.5 transition" />
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4 sm:mb-5">Contact Us</h4>
                <ul className="space-y-3 sm:space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <a href="tel:+919636363197" className="hover:text-emerald-400 transition">
                      <p className="text-white font-medium">+91 96363 63197</p>
                      <p className="text-xs mt-0.5">Emergency &amp; booking line</p>
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <a href="mailto:info@geetanjalihealthcare.com" className="hover:text-emerald-400 transition break-all">
                      info@geetanjalihealthcare.com
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    Open 24x7 — All days
                  </li>
                  <li className="flex items-start gap-3">
                    <Home className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    Jaipur &amp; all Rajasthan
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-8 sm:mt-10 pt-5 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-center sm:text-left">
              <span>© {new Date().getFullYear()} Geetanjali Health Care. All Rights Reserved.</span>
              <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
                <Link href="/privacy" className="hover:text-emerald-400 transition">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-emerald-400 transition">Terms &amp; Conditions</Link>
                <Link href="/refund" className="hover:text-emerald-400 transition">Refund Policy</Link>
              </div>
            </div>
          </div>
        </footer>

        {/* ===== EXPERT CONSULT MODAL ===== */}
        {showExpertModal && (
          <div
            className="fixed inset-0 z-[1200] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowExpertModal(false)}
          >
            <div
              className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowExpertModal(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition"
              >
                <X className="w-5 h-5 text-slate-700" />
              </button>

              <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 text-center">Talk to an Expert</h2>
              <p className="text-sm text-slate-500 text-center mt-2 mb-6">
                Apne sawalon ke liye humse direct baat karein. Neeche diye number par click karke call karein.
              </p>

              <div className="space-y-3">
                <a
                  href="tel:+919636363197"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition group"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 font-medium">Sleep Expert Helpline</p>
                    <p className="text-base font-bold text-slate-900">+91 96363 63197</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-600 group-hover:translate-x-1 transition" />
                </a>

                <a
                  href="tel:+919636363197"
                  className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition group"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 font-medium">Emergency &amp; Booking Line</p>
                    <p className="text-base font-bold text-slate-900">+91 96363 63197</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-600 group-hover:translate-x-1 transition" />
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>24x7 available — Hindi &amp; English mein baat karein</span>
              </div>
            </div>
          </div>
        )}

      </main>
    </>
  );
}