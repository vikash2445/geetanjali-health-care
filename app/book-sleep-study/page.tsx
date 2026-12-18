'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { useCart } from '@/context/CartContext';
import {
  ArrowLeft, CheckCircle, X, MessageCircle, Phone,
  Calendar, Clock, Home, Bed, Microscope, Activity
} from 'lucide-react';

// Apna WhatsApp number yahan daalein (country code ke saath, bina + ke)
const WHATSAPP_NUMBER = '919636363197';

const sleepStudyLevels = [
  {
    id: 'level3',
    level: 'Level 3',
    name: 'Home Sleep Apnea Test',
    price: 3000,
    tag: 'Basic Screening',
    description: 'Sirf diagnosis ke liye. Breathing, airflow, oxygen levels aur heart rate monitor karta hai.',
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
  },
  {
    id: 'level2',
    level: 'Level 2',
    name: 'Home Polysomnography (PSG)',
    price: 4000,
    tag: 'Detailed Diagnosis',
    description: 'Diagnosis + sabhi probes. Level 1 jaisa hi parameters, lekin ghar par.',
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
  },
  {
    id: 'level1',
    level: 'Level 1',
    name: 'In-Lab PSG + Titration',
    price: 5500,
    tag: 'Gold Standard',
    description: 'Diagnosis + Titration dono. Gold standard test, CPAP pressure bhi determine karta hai.',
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
        }
        .level-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.08);
          border-color: #4f46e5;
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
          margin-bottom: 10px;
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
        }
        @media (max-width: 640px) {
          .book-page { padding: 0 16px 32px; }
          .levels-grid { grid-template-columns: 1fr; }
          .page-header h1 { font-size: 1.8rem; }
          .page-header { padding: 24px 16px; }
        }
      `}</style>

      <Navbar cartCount={cartCount} />

      <div className="book-page">
        <div className="top-bar">
          <Link href="/sleep-care" className="back-link">
            <ArrowLeft className="w-4 h-4" /> Back to Sleep Care
          </Link>
        </div>

        <div className="page-header">
          <h1>Book Your Sleep Study</h1>
          <p>
            Apni symptoms ke hisaab se sahi sleep study level chunein. Har level ka apna purpose hai.
            Neeche details aur price dekh kar WhatsApp par direct booking karein.
          </p>
        </div>

        <div className="levels-grid">
          {sleepStudyLevels.map((level) => (
            <div key={level.id} className="level-card">
              <div className="level-image-wrap">
                <img
                  src={level.image}
                  alt={`${level.level} - ${level.name}`}
                  onError={(e) => {
                    e.currentTarget.src = '/images/services/sleep-care.jpg';
                  }}
                />
              </div>

              <div className="level-body">
                <span className="level-badge">
                  {level.level} • {level.tag}
                </span>
                <div className="level-title">{level.name}</div>
                <div className="level-name">{level.level}</div>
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