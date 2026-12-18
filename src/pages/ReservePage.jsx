import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import {
  RESERVE_FAQS,
  RESERVE_GUESTS,
  RESERVE_TIMES,
} from '../data/reserveData';
import PillButton from '../components/PillButton';
import './ReservePage.css';

export default function ReservePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    time: '19:30',
    guests: '2 guests',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaqs, setOpenFaqs] = useState([0]);

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="reserve-page">
      <section className="reserve-top">
        <div className="reserve-info">
          <p className="eyebrow">(RESERVE)&nbsp;&nbsp;TABLES FOR ONE TO EIGHT</p>
          <h1 className="h1-hero">
            Book a
            <br />
            <span className="serif-italic">table.</span>
          </h1>
          <p className="body-copy reserve-info__intro">
            We hold half the room for walk-ins every night. For the other half,
            tell us when you’re coming and we’ll keep the oven hot.
          </p>

          <div className="reserve-details-grid">
            <div className="reserve-detail">
              <span className="eyebrow">ADDRESS</span>
              <a
                href="https://maps.google.com/?q=Rruga+Mustafa+Matohiti+18+Tirana"
                target="_blank"
                rel="noreferrer"
                className="reserve-detail__line"
              >
                Rruga Mustafa Matohiti 18
              </a>
              <span className="reserve-detail__sub">1001 Tirana, Shqipëri</span>
            </div>

            <div className="reserve-detail">
              <span className="eyebrow">HOURS</span>
              <span className="reserve-detail__line">
                Tue – Sun, from 18:00
              </span>
              <span className="reserve-detail__sub">Lunch Fri – Sun 12:00</span>
            </div>

            <div className="reserve-detail">
              <span className="eyebrow">PHONE</span>
              <a href="tel:+35542200000" className="reserve-detail__line">
                +355 4 220 0000
              </a>
              <span className="reserve-detail__sub">Calls 15:00 – 18:00</span>
            </div>

            <div className="reserve-detail">
              <span className="eyebrow">GROUPS</span>
              <span className="reserve-detail__line">Nine or more?</span>
              <a
                href="mailto:ciao@brumi.al"
                className="reserve-detail__sub"
              >
                ciao@brumi.al
              </a>
            </div>
          </div>
        </div>

        <div className="reserve-form-card">
          <h2 className="reserve-form-card__title">Your evening</h2>

          {submitted ? (
            <div className="reserve-success">
              <p className="eyebrow">REQUEST RECEIVED</p>
              <p className="body-copy">
                Grazie, {form.name || 'mik'}. We’ve noted your request for{' '}
                {form.guests} at {form.time}
                {form.date ? ` on ${form.date}` : ''}. Arben will confirm by
                email at {form.email} within the hour.
              </p>
              <div>
                <PillButton
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                >
                  MODIFY REQUEST
                </PillButton>
              </div>
            </div>
          ) : (
            <form className="reserve-form" onSubmit={handleSubmit}>
              <label className="reserve-field" htmlFor="reserve-name">
                <span className="reserve-field__label">NAME</span>
                <input
                  id="reserve-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="reserve-field__input"
                  placeholder="Arta Berisha"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </label>

              <label className="reserve-field" htmlFor="reserve-email">
                <span className="reserve-field__label">EMAIL</span>
                <input
                  id="reserve-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="reserve-field__input"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </label>

              <div className="reserve-form__row">
                <label className="reserve-field" htmlFor="reserve-date">
                  <span className="reserve-field__label">DATE</span>
                  <input
                    id="reserve-date"
                    name="date"
                    type="date"
                    required
                    className="reserve-field__input"
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                  />
                </label>

                <label className="reserve-field" htmlFor="reserve-time">
                  <span className="reserve-field__label">TIME</span>
                  <select
                    id="reserve-time"
                    name="time"
                    className="reserve-field__input"
                    value={form.time}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, time: e.target.value }))
                    }
                  >
                    {RESERVE_TIMES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="reserve-form__row">
                <label className="reserve-field" htmlFor="reserve-guests">
                  <span className="reserve-field__label">GUESTS</span>
                  <select
                    id="reserve-guests"
                    name="guests"
                    className="reserve-field__input"
                    value={form.guests}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, guests: e.target.value }))
                    }
                  >
                    {RESERVE_GUESTS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="reserve-field" htmlFor="reserve-phone">
                  <span className="reserve-field__label">PHONE</span>
                  <input
                    id="reserve-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="reserve-field__input"
                    placeholder="+355 ..."
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                  />
                </label>
              </div>

              <label className="reserve-field" htmlFor="reserve-notes">
                <span className="reserve-field__label">
                  ANYTHING WE SHOULD KNOW?
                </span>
                <textarea
                  id="reserve-notes"
                  name="notes"
                  className="reserve-field__input reserve-field__textarea"
                  placeholder="Allergies, gluten-free dough, or asking for Table Seven..."
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                />
              </label>

              <div>
                <PillButton type="submit" variant="solid">
                  REQUEST MY TABLE
                </PillButton>
              </div>

              <p className="reserve-form__footnote">
                We confirm every booking by email within the hour, from 15:00
                daily.
              </p>
            </form>
          )}
        </div>
      </section>

      <section className="reserve-faq-section" aria-label="Before you arrive">
        <div className="reserve-faq-head">
          <p className="eyebrow">(GOOD TO KNOW)</p>
          <h2 className="h2-display">
            Before you <span className="serif-italic">arrive.</span>
          </h2>
        </div>

        <div className="reserve-faq-list">
          {RESERVE_FAQS.map((item, idx) => {
            const isOpen = openFaqs.includes(idx);
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-item__trigger"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-item__question">{item.question}</span>
                  <motion.span
                    className="faq-item__icon"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 34 }}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-item__body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 34,
                      }}
                    >
                      <p className="body-copy faq-item__answer">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="private-dining" aria-label="Private dining">
        <img
          src={ASSETS.privateDining}
          alt="Warm lanterns glowing under the arches in the back room"
          className="private-dining__bg"
          loading="lazy"
        />
        <div className="private-dining__scrim" aria-hidden="true" />
        <div className="private-dining__content">
          <p className="eyebrow">(PRIVATE DINING)</p>
          <h2 className="h2-display" style={{ fontSize: 'clamp(36px, 4.4vw, 60px)' }}>
            The back room is yours <span className="serif-italic">for the night.</span>
          </h2>
          <PillButton
            href="mailto:ciao@brumi.al?subject=Private%20dining"
            variant="solid"
          >
            PLAN AN EVENT
          </PillButton>
        </div>
      </section>
    </main>
  );
}
