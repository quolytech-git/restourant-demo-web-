import { Link } from 'react-router-dom';
import { JOURNAL_ARTICLES } from '../data/journalData';
import './JournalPage.css';

export default function JournalPage() {
  const featured =
    JOURNAL_ARTICLES.find((a) => a.featured) || JOURNAL_ARTICLES[0];
  const others = JOURNAL_ARTICLES.filter((a) => a.slug !== featured.slug);

  return (
    <main className="journal-page">
      <header className="journal-hero">
        <div className="journal-hero__left">
          <p className="eyebrow">(JOURNAL)&nbsp;&nbsp;NEWS, EVENTS &amp; RECIPES</p>
          <h1 className="h1-hero">
            Stories from
            <br />
            <span className="serif-italic">the oven.</span>
          </h1>
        </div>
        <p className="body-copy journal-hero__note">
          What’s new in the kitchen, what’s coming up at the long table, and
          the recipes we’re asked for most.
        </p>
      </header>

      <Link
        to={`/journal/${featured.slug}`}
        className="journal-featured"
        data-cursor="view"
      >
        <div className="journal-featured__media">
          <img src={featured.image} alt={featured.title} />
        </div>
        <div className="journal-featured__copy">
          <div className="journal-meta-line">
            <span>{featured.category}</span>
            <span className="journal-meta-line__date">{featured.date}</span>
          </div>
          <h2 className="journal-featured__title">{featured.title}</h2>
          <p className="body-copy">{featured.excerpt}</p>
          <span className="eyebrow" style={{ marginTop: '8px' }}>
            READ STORY →
          </span>
        </div>
      </Link>

      <section className="journal-archive" aria-label="More stories">
        <div className="journal-archive__grid">
          {others.map((article) => (
            <Link
              key={article.slug}
              to={`/journal/${article.slug}`}
              className="journal-archive-card"
              data-cursor="view"
            >
              <div className="journal-archive-card__media">
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>
              <div className="journal-meta-line">
                <span>{article.category}</span>
                <span className="journal-meta-line__date">{article.date}</span>
              </div>
              <h3 className="journal-archive-card__title">{article.title}</h3>
              <p className="body-copy">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
