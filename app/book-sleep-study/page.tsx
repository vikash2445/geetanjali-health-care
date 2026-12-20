'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import {
  ArrowLeft, CheckCircle, X, MessageCircle, Phone,
  Calendar, Clock, Home, Bed, Microscope, Activity,
  Shield, Star, Users, Award, Sparkles, ChevronRight,
  HeartPulse, FileText, Zap
} from 'lucide-react';

const WHATSAPP_NUMBER = '919636363197';

const sleepStudyLevels = [
  {
    id: 'level3',
    level: 'Level 3',
    name: 'Home Sleep Apnea Test',
    price: 3000,
    tag: 'Basic Screening',
    emoji: '🏠',
    highlight: 'Ghar par, aaram se test',
    description: 'Sirf diagnosis ke liye. Breathing, airflow, oxygen levels aur heart rate monitor karta hai — ghar par, bina hospital jaye.',
    includes: [
      'Diagnosis only',
      'Breathing & airflow monitoring',
      'Oxygen saturation',
      'Heart rate monitoring',
    ],
    notIncludes: ['Brain activity (EEG)', 'CPAP titration'],
    image: '/images/services/sleep-study-level3.jpg',
    bestFor: 'Sleep apnea screening ke liye suitable',
    color: 'bg-teal-50',
    borderColor: 'border-teal-200',
    accent: 'text-teal-600',
    bgGradient: 'from-teal-50 to-emerald-50',
  },
  {
    id: 'level2',
    level: 'Level 2',
    name: 'Home Polysomnography (PSG)',
    price: 4000,
    tag: 'Detailed Diagnosis',
    emoji: '🔬',
    highlight: 'Poori neend ka detailed analysis',
    description: 'Diagnosis + sabhi probes. Level 1 jaisa hi parameters, lekin ghar par — brain, eyes, muscles, heart aur breathing sab monitor hota hai.',
    includes: [
      'Diagnosis + all probes',
      'Brain activity (EEG)',
      'Eye & muscle monitoring',
      'Heart rate & breathing',
      'Oxygen saturation',
    ],
    notIncludes: ['CPAP titration'],
    image: '/images/services/sleep-study-level2.jpg',
    bestFor: 'Moderate sleep apnea diagnosis ke liye',
    color: 'bg-blue-50',
    borderColor: 'border-blue-200',
    accent: 'text-blue-600',
    bgGradient: 'from-blue-50 to-indigo-50',
  },
  {
    id: 'level1',
    level: 'Level 1',
    name: 'In-Lab PSG + Titration',
    price: 5500,
    tag: 'Gold Standard',
    emoji: '🏆',
    highlight: 'Gold standard — diagnosis + treatment',
    description: 'Diagnosis + Titration dono. Gold standard test, CPAP pressure bhi determine karta hai — technician ki nigrani mein, lab mein.',
    includes: [
      'Diagnosis + Titration',
      'Complete sleep analysis',
      'Brain activity (EEG)',
      'CPAP pressure titration',
      'Technician monitored',
    ],
    notIncludes: [],
    image: '/images/services/sleep-study-level1.jpg',
    bestFor: 'Severe sleep apnea aur CPAP treatment ke liye',
    color: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    accent: 'text-indigo-600',
    bgGradient: 'from-indigo-50 to-purple-50',
  },
];

const faqs = [
  {
    q: 'Sleep study kya hota hai?',
    a: 'Sleep study ek test hai jo aapki neend ke dauran breathing, oxygen level, heart rate aur brain activity monitor karta hai — taaki sleep apnea jaise disorders ka pata chal sake.',
  },
  {
    q: 'Kya test ghar par ho sakta hai?',
    a: 'Haan! Level 3 aur Level 2 tests ghar par ho sakte hain. Level 1 test lab mein hota hai kyunki usme technician ki zaroorat hoti hai.',
  },
  {
    q: 'Report kitne din mein milti hai?',
    a: 'Report usually 48 hours mein mil jati hai. Aapko WhatsApp ya email par bhi bheji ja sakti hai.',
  },
  {
    q: 'Kya test safe hai?',
    a: 'Bilkul safe hai. Test mein koi injection ya surgery nahi hoti — sirf sensors lagaye jaate hain jo aapki neend mein disturbance nahi karte.',
  },
  {
    q: 'Kaunsa level mujhe choose karna chahiye?',
    a: 'Agar aapko sirf screening chahiye to Level 3. Detailed diagnosis ke liye Level 2. Agar CPAP treatment bhi shuru karni hai to Level 1 — humse consult karke decide karein.',
  },
];

export default function BookSleepStudyPage() {
  const { cartCount } = useCart();

  const sendToWhatsApp = (level: typeof sleepStudyLevels[0]) => {
    const message =
      `Hello Geetanjali Health Care,%0A%0A` +
      `I want to book *${level.level} - ${level.name}*%0A` +
      `Price: ₹${level.price}%0A` +
      `Details: ${level.description}%0A` +
      `Best for: ${level.bestFor}%0A%0A` +
      `Please confirm my booking.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Inter', sans-serif;
          background: #f8fafc;
          color: #0d1b2a;
        }

        .book-page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px 60px;
        }

        /* ===== HERO ===== */
        .hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #064e3b 100%);
          border-radius: 0 0 32px 32px;
          padding: 60px 40px 70px;
          margin-bottom: 32px;
        }
        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%);
          border-radius: 50%;
        }
        .hero::after {
          content: '';
          position: absolute;
          bottom: -40%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
          border-radius: 50%;
        }
        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50px;
          color: #34d399;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 20px;
        }
        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.1;
          margin-bottom: 12px;
        }
        .hero h1 span {
          color: #34d399;
        }
        .hero p {
          font-size: 1.05rem;
          color: #cbd5e1;
          line-height: 1.7;
          margin-bottom: 28px;
        }
        .hero-buttons {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #10b981;
          color: #fff;
          padding: 14px 28px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }
        .hero-btn-primary:hover {
          background: #059669;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(16, 185, 129, 0.4);
        }
        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          color: #fff;
          padding: 14px 28px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.25);
          transition: all 0.3s ease;
        }
        .hero-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .hero-trust {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px;
          margin-top: 28px;
          font-size: 0.8rem;
          color: #94a3b8;
        }
        .hero-trust span {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .hero-trust svg { color: #34d399; }

        .top-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 24px 0 16px;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #4f46e5;
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
        }
        .back-link:hover { text-decoration: underline; }

        .page-header {
          background: #ffffff;
          border-radius: 24px;
          padding: 40px 48px;
          margin-bottom: 32px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }
        .page-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2.4rem;
          font-weight: 700;
          color: #0d1b2a;
          margin-bottom: 8px;
        }
        .page-header p {
          font-size: 0.95rem;
          color: #4a5568;
          line-height: 1.7;
          max-width: 700px;
        }

        /* ===== LEVEL CARDS ===== */
        .levels-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 40px;
        }

        .level-card {
          background: #ffffff;
          border: 2px solid #e8edf2;
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
          position: relative;
        }
        .level-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
          border-color: #4f46e5;
        }
        .level-card.featured {
          border-color: #4f46e5;
          box-shadow: 0 12px 40px rgba(79, 70, 229, 0.15);
        }
        .level-card.featured::before {
          content: 'MOST POPULAR';
          position: absolute;
          top: 16px;
          right: -32px;
          background: #4f46e5;
          color: #fff;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 4px 40px;
          transform: rotate(45deg);
          z-index: 2;
        }

        .level-image-wrap {
          width: 100%;
          height: 180px;
          overflow: hidden;
          background: #eef2ff;
          position: relative;
        }
        .level-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .level-image-wrap .emoji-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          width: 44px;
          height: 44px;
          background: #ffffff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .level-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .level-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 50px;
          margin-bottom: 12px;
          width: fit-content;
          background: #eef2ff;
          color: #4f46e5;
          border: 1px solid #c7d2fe;
        }

        .level-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0d1b2a;
          margin-bottom: 2px;
        }
        .level-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: #4f46e5;
          margin-bottom: 4px;
        }
        .level-highlight {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #059669;
          background: #ecfdf5;
          padding: 6px 12px;
          border-radius: 8px;
          margin-bottom: 12px;
          width: fit-content;
        }
        .level-desc {
          font-size: 0.82rem;
          color: #4a5568;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .price {
          font-size: 2.2rem;
          font-weight: 800;
          color: #4f46e5;
          margin-bottom: 4px;
        }
        .price span {
          font-size: 0.85rem;
          font-weight: 500;
          color: #6b7280;
        }
        .best-for {
          font-size: 0.78rem;
          color: #6b7280;
          margin-bottom: 16px;
          font-style: italic;
        }

        .includes-list {
          list-style: none;
          padding: 0;
          margin-bottom: 20px;
          flex: 1;
        }
        .includes-list li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.82rem;
          color: #334155;
          padding: 5px 0;
        }
        .includes-list li .check-icon { color: #22c55e; flex-shrink: 0; margin-top: 2px; }
        .includes-list li .x-icon { color: #ef4444; flex-shrink: 0; margin-top: 2px; }

        .book-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #25D366;
          color: #fff;
          padding: 14px 24px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.9rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          text-decoration: none;
        }
        .book-btn:hover {
          background: #1da851;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(37, 211, 102, 0.3);
        }

        /* ===== COMPARE TABLE ===== */
        .compare-section {
          background: #ffffff;
          border-radius: 24px;
          padding: 40px;
          margin-bottom: 32px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          overflow-x: auto;
        }
        .compare-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #0d1b2a;
          margin-bottom: 8px;
        }
        .compare-section p {
          font-size: 0.9rem;
          color: #6b7280;
          margin-bottom: 24px;
        }
        .compare-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }
        .compare-table th {
          text-align: left;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #6b7280;
          font-weight: 700;
          padding: 12px 16px;
          border-bottom: 2px solid #e8edf2;
        }
        .compare-table td {
          padding: 14px 16px;
          font-size: 0.85rem;
          color: #334155;
          border-bottom: 1px solid #f1f5f9;
        }
        .compare-table tr:last-child td {
          border-bottom: none;
        }
        .compare-table td:first-child {
          font-weight: 600;
          color: #0d1b2a;
        }
        .compare-table .yes {
          color: #22c55e;
          font-weight: 600;
        }
        .compare-table .no {
          color: #ef4444;
          font-weight: 600;
        }

        /* ===== FAQ ===== */
        .faq-section {
          background: #ffffff;
          border-radius: 24px;
          padding: 40px;
          margin-bottom: 32px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        }
        .faq-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #0d1b2a;
          margin-bottom: 24px;
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .faq-item {
          background: #f8fafc;
          border: 1px solid #e8edf2;
          border-radius: 16px;
          padding: 20px 24px;
          transition: all 0.3s ease;
        }
        .faq-item:hover {
          border-color: #4f46e5;
          background: #eef2ff;
        }
        .faq-q {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0d1b2a;
          margin-bottom: 6px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .faq-q svg {
          color: #4f46e5;
          flex-shrink: 0;
        }
        .faq-a {
          font-size: 0.85rem;
          color: #4a5568;
          line-height: 1.7;
          padding-left: 24px;
        }

        .info-strip {
          background: #eef2ff;
          border-radius: 20px;
          padding: 24px 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          justify-content: center;
          margin-bottom: 32px;
        }
        .info-strip .item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #0d1b2a;
        }
        .info-strip .item svg { color: #4f46e5; }

        .note {
          font-size: 0.8rem;
          color: #6b7280;
          text-align: center;
          margin-bottom: 32px;
        }

        @media (max-width: 1024px) {
          .book-page { padding: 0 20px 40px; }
          .levels-grid { grid-template-columns: 1fr 1fr; }
          .page-header { padding: 32px 24px; }
          .hero { padding: 40px 24px 50px; }
          .hero h1 { font-size: 2.2rem; }
        }
        @media (max-width: 640px) {
          .book-page { padding: 0 16px 32px; }
          .levels-grid { grid-template-columns: 1fr; }
          .page-header h1 { font-size: 1.8rem; }
          .page-header { padding: 24px 16px; }
          .hero { padding: 32px 16px 40px; }
          .hero h1 { font-size: 1.8rem; }
          .compare-section, .faq-section { padding: 24px 16px; }
        }
      `}</style>

      <Navbar cartCount={cartCount} />

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            <Sparkles className="w-4 h-4" />
            Sleep Study — Ghar Par, Aaram Se
          </span>
          <h1>
            Apni Neend Ka <span>Sahi Diagnosis</span> Karein
          </h1>
          <p>
            Sleep apnea, snoring ya daytime sleepiness? Hamare sleep study se aapko pata chalega
            ki aapki neend mein kya problem hai — bina hospital jaye, ghar par.
          </p>
          <div className="hero-buttons">
            <a href="tel:+919636363197" className="hero-btn-primary">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href="https://wa.me/919636363197"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-secondary"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
          <div className="hero-trust">
            <span><Shield className="w-4 h-4" /> Safe & Painless</span>
            <span><Clock className="w-4 h-4" /> Report in 48 hours</span>
            <span><Users className="w-4 h-4" /> 5000+ Patients</span>
            <span><Award className="w-4 h-4" /> Doctor Supervised</span>
          </div>
        </div>
      </section>

      <div className="book-page">
        <div className="top-bar">
          <Link href="/sleep-care" className="back-link">
            <ArrowLeft className="w-4 h-4" /> Back to Sleep Care
          </Link>
        </div>

        {/* ===== LEVELS ===== */}
        <div className="levels-grid">
          {sleepStudyLevels.map((level, index) => (
            <div
              key={level.id}
              className={`level-card ${index === 1 ? 'featured' : ''}`}
            >
              <div className="level-image-wrap">
                <img
                  src={level.image}
                  alt={`${level.level} - ${level.name}`}
                  onError={(e) => {
                    e.currentTarget.src = '/images/services/sleep-care.jpg';
                  }}
                />
                <div className="emoji-badge">{level.emoji}</div>
              </div>

              <div className="level-body">
                <span className="level-badge">
                  {level.level} • {level.tag}
                </span>
                <div className="level-title">{level.name}</div>
                <div className="level-name">{level.level}</div>
                <div className="level-highlight">
                  <Zap className="w-3.5 h-3.5" />
                  {level.highlight}
                </div>
                <p className="level-desc">{level.description}</p>

                <div className="price">
                  ₹{level.price.toLocaleString('en-IN')}
                  <span> / study</span>
                </div>
                <div className="best-for">Best for: {level.bestFor}</div>

                <ul className="includes-list">
                  {level.includes.map((item, i) => (
                    <li key={i}>
                      <CheckCircle className="w-4 h-4 check-icon" />
                      {item}
                    </li>
                  ))}
                  {level.notIncludes.map((item, i) => (
                    <li key={i}>
                      <X className="w-4 h-4 x-icon" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  className="book-btn"
                  onClick={() => sendToWhatsApp(level)}
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ===== COMPARE TABLE ===== */}
        <section className="compare-section">
          <h2>Kaunsa Level Aapke Liye Sahi Hai?</h2>
          <p>Ek nazar mein comparison dekhein aur sahi decide karein.</p>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Level 3 (₹3,000)</th>
                <th>Level 2 (₹4,000)</th>
                <th>Level 1 (₹5,500)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Diagnosis</td>
                <td className="yes">✓</td>
                <td className="yes">✓</td>
                <td className="yes">✓</td>
              </tr>
              <tr>
                <td>Brain activity (EEG)</td>
                <td className="no">✗</td>
                <td className="yes">✓</td>
                <td className="yes">✓</td>
              </tr>
              <tr>
                <td>CPAP Titration</td>
                <td className="no">✗</td>
                <td className="no">✗</td>
                <td className="yes">✓</td>
              </tr>
              <tr>
                <td>Ghar par possible</td>
                <td className="yes">✓</td>
                <td className="yes">✓</td>
                <td className="no">Lab only</td>
              </tr>
              <tr>
                <td>Technician monitored</td>
                <td className="no">✗</td>
                <td className="no">✗</td>
                <td className="yes">✓</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* ===== FAQ ===== */}
        <section className="faq-section">
          <h2>Common Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">
                  <FileText className="w-4 h-4" />
                  {faq.q}
                </div>
                <p className="faq-a">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== INFO STRIP ===== */}
        <div className="info-strip">
          <div className="item"><Clock className="w-4 h-4" /> Report within 48 hours</div>
          <div className="item"><Home className="w-4 h-4" /> Home visit included</div>
          <div className="item"><Calendar className="w-4 h-4" /> Flexible scheduling</div>
          <div className="item"><Phone className="w-4 h-4" /> 24x7 support</div>
        </div>

        <p className="note">
          * Price includes device setup, monitoring, and report. For any confusion, consult our expert first.
        </p>
      </div>
    </>
  );
}