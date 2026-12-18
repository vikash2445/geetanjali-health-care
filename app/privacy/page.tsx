'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import { Shield, Lock, Eye, FileText, Phone, Mail, ChevronRight, Home } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const { cartCount } = useCart();

  const sections = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: '1. Information We Collect',
      content: [
        'Personal details: name, phone number, email, and delivery address that you provide when booking or making an enquiry.',
        'Health information: medical details you share for sleep study, oxygen therapy, or equipment rental services.',
        'Payment information: billing details (we process payments through secure payment gateways and do not store card details).',
        'Website usage: IP address, browser type, and pages visited — used only to improve our website.',
      ],
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: '2. How We Use Your Information',
      content: [
        'To process your healthcare service and equipment rental requests.',
        'To schedule appointments, deliveries, and installations.',
        'To provide customer support and follow-ups.',
        'To comply with legal and regulatory requirements.',
        'To send promotional updates only with your consent.',
      ],
    },
    {
      icon: <Lock className="w-5 h-5" />,
      title: '3. Data Security',
      content: [
        'We use reasonable technical and organizational measures to protect your personal and health information from unauthorized access, alteration, or disclosure.',
        'Your data is stored on secure servers and is accessible only to authorized staff.',
        'We do not sell your information to third parties.',
      ],
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: '4. Information Sharing',
      content: [
        'We share your information only: (a) with your consent, (b) with essential service partners (delivery, installation, payment gateway), and (c) as required by law.',
        'Medical information may be shared with doctors and healthcare professionals for treatment purposes.',
        'We do not sell your data to any third party for marketing purposes.',
      ],
    },
    {
      icon: <Lock className="w-5 h-5" />,
      title: '5. Cookies & Tracking',
      content: [
        'Our website uses cookies to improve your experience — such as remembering cart items or preferences.',
        'You can disable cookies through your browser settings, but some features may not work properly.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '6. Your Rights',
      content: [
        'You may request access to, correction of, or deletion of your personal information.',
        'You may opt out of marketing communications at any time.',
        'To make a request, please contact us using the details below.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '7. Data Retention',
      content: [
        'We retain your information for as long as necessary to provide our services or as required by legal obligations.',
        'Upon request, we will delete your data, subject to applicable legal requirements.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '8. Children\'s Privacy',
      content: [
        'Our services are not directly targeted at children under 18 years of age. If you believe that we have collected information from a child, please contact us.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '9. Changes to This Policy',
      content: [
        'We may update this Privacy Policy from time to time. Changes will be posted on this page.',
        'For significant changes, we may notify you via email or a website notice.',
      ],
    },
  ];

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main className="min-h-screen bg-slate-50">

        {/* Hero */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 mb-4">
              <Link href="/" className="hover:text-emerald-400 transition">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-emerald-400 font-semibold">Privacy Policy</span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-400/30">
                <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Privacy Policy
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Your privacy is important to us. This policy explains how we collect,
                  use, and protect your information.
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-10 space-y-8">
            {sections.map((section, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    {section.icon}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-2 pl-1">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div className="bg-emerald-50 rounded-2xl p-5 sm:p-6 border border-emerald-100">
              <h2 className="text-lg font-bold text-slate-900 mb-3">10. Contact Us</h2>
              <p className="text-sm text-slate-600 mb-4">
                If you have any questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <a href="tel:+919636363197" className="flex items-center gap-2 text-emerald-700 font-semibold hover:underline">
                  <Phone className="w-4 h-4" /> +91 96363 63197
                </a>
                <a href="mailto:geetanjalihealthcare16@gmail.com" className="flex items-center gap-2 text-emerald-700 font-semibold hover:underline break-all">
                  <Mail className="w-4 h-4" /> geetanjalihealthcare16@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:gap-3 transition-all"
            >
              <Home className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}