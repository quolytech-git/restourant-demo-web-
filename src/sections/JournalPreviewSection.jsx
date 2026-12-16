import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { JOURNAL_ARTICLES } from '../data/journalData';
import './JournalPreviewSection.css';

const HOME_JOURNAL_SLUGS = [
  'a-night-with-san-marzano',
  'saturday-pizza-school',
  'truffle-season-has-arrived',
];

const HOME_ARTICLES = HOME_JOURNAL_SLUGS.map((slug) =>
  JOURNAL_ARTICLES.find((a) => a.slug === slug)
).filter(Boolean);

export default function JournalPreviewSection() {
  return (
    <section className="journal-preview" aria-label="From the journal">
      <div className="journal-preview__header">
        <div className="journal-preview__title-wrap">
          <p className="eyebrow">(07)&nbsp;&nbsp;FROM THE JOURNAL</p>
          <h2 className="h2-display">
            What’s cooking <span className="serif-italic">lately.</span>
          </h2>
        </div>

        <Link to="/journal" className="journal-preview__all">
          ALL STORIES →
        </Link>
      </div>

      <div className="journal-preview__grid">
        {HOME_ARTICLES.map((article, idx) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.75,
              delay: idx * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              to={`/journal/${article.slug}`}
              className="journal-card"
              data-cursor="view"
            >
              <div className="journal-card__media">
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>
              <span className="journal-card__date">{article.date}</span>
              <h3 className="journal-card__title">{article.title}</h3>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
