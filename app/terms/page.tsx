'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import { FileText, Shield, Phone, Mail, ChevronRight, Home, AlertCircle, CheckCircle } from 'lucide-react';

export default function TermsConditionsPage() {
  const { cartCount } = useCart();

  const sections = [
    {
      icon: <FileText className="w-5 h-5" />,
      title: '1. Introduction',
      content: [
        'These Terms & Conditions ("Terms") govern the use of the website and services provided by Geetanjali Health Care ("we", "our", "us").',
        'By using our website or booking our services, you agree to these Terms.',
        'If you do not agree to these Terms, please do not use the website or our services.',
      ],
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      title: '2. Services',
      content: [
        'Geetanjali Health Care provides home healthcare services, medical equipment rental, oxygen therapy, sleep care, patient monitoring, and homecare services.',
        'Service availability, pricing, and terms may change from time to time.',
        'Equipment rentals may be subject to a security deposit, minimum rental period, and return conditions.',
        'Medical equipment should be used only under the advice of a doctor or the guidance of a trained technician.',
      ],
    },
    {
      icon: <AlertCircle className="w-5 h-5" />,
      title: '3. User Responsibilities',
      content: [
        'You must provide accurate personal and medical information.',
        'You must use the equipment only for its prescribed purpose and are responsible for its care.',
        'You must report any damage or malfunction immediately.',
        'You must not use the website for any illegal, harmful, or unauthorized purpose.',
      ],
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: '4. Booking & Payment',
      content: [
        'Bookings can be made via WhatsApp, phone call, or through the website.',
        'Payment terms will be confirmed at the time of booking (advance, rental, security deposit, etc.).',
        'We may change prices without prior notice, but such changes will not apply to confirmed bookings.',
        'Cancellation and refund policies may be specified separately.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '5. Rental Terms',
      content: [
        'The rental period may be daily, weekly, or monthly — to be confirmed at the time of booking.',
        'Equipment must be returned in clean and working condition.',
        'Additional charges may apply for late returns.',
        'The user is responsible for any damage to or loss of the equipment (except normal wear and tear).',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '6. Medical Disclaimer',
      content: [
        'The information provided on our website is for educational and informational purposes only.',
        'It is not a substitute for professional medical advice, diagnosis, or treatment.',
        'Please consult a qualified doctor for any health concerns.',
        'In case of an emergency, immediately contact the nearest hospital or emergency services.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '7. Limitation of Liability',
      content: [
        'Geetanjali Health Care shall not be liable for any indirect, incidental, or consequential damages.',
        'Our total liability for any claim shall be limited to the amount paid by you for the relevant service.',
        'We emphasize that the user is responsible for the proper use and maintenance of the equipment.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '8. Intellectual Property',
      content: [
        'The content, logo, text, images, and design of this website are the property of Geetanjali Health Care.',
        'No content may be copied, reproduced, or distributed without permission.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '9. Third-Party Links',
      content: [
        'Our website may contain links to third-party websites (such as WhatsApp and payment gateways).',
        'We are not responsible for the privacy practices or content of those third-party websites.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '10. Changes to Terms',
      content: [
        'We may update these Terms from time to time.',
        'Updated Terms will be posted on the website with an effective date.',
        'Continued use of the website means you agree to the updated Terms.',
      ],
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: '11. Governing Law',
      content: [
        'These Terms are governed by the laws of India.',
        'The courts in Jaipur, Rajasthan shall have exclusive jurisdiction over any disputes.',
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
              <span className="text-emerald-400 font-semibold">Terms &amp; Conditions</span>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-400/30">
                <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Terms &amp; Conditions
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                  Please read these terms carefully before using our website and services.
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
              <h2 className="text-lg font-bold text-slate-900 mb-3">12. Contact Us</h2>
              <p className="text-sm text-slate-600 mb-4">
                If you have any questions about these Terms &amp; Conditions, please contact us:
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