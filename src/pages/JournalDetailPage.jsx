import { Link, useParams } from 'react-router-dom';
import { JOURNAL_ARTICLES } from '../data/journalData';
import './JournalDetailPage.css';

export default function JournalDetailPage() {
  const { slug } = useParams();
  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0];

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <main className="article-page">
      <div className="article-topbar">
        <Link to="/journal" className="dish-hero__back">
          ← ALL STORIES
        </Link>
        <div className="article-meta">
          <span className="eyebrow">{article.category}</span>
          <span>{article.fullDate}</span>
          <span>{article.readTime}</span>
        </div>
      </div>

      <header className="article-header">
        <h1 className="h2-display">{article.title}</h1>
        <p className="article-lead">{article.excerpt}</p>
      </header>

      <div className="article-hero-img">
        <img src={article.image} alt={article.title} />
      </div>

      <article className="article-body">
        {article.sections.map((sec) => (
          <section key={sec.heading} className="article-section">
            <h2 className="article-section__heading">{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i} className="article-section__p">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>

      <section className="article-related" aria-label="Keep reading">
        <div className="dish-related__head">
          <h2 className="h2-display">
            Keep <span className="serif-italic">reading.</span>
          </h2>
          <Link to="/journal" className="journal-preview__all">
            ALL STORIES →
          </Link>
        </div>

        <div className="journal-archive__grid">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={`/journal/${item.slug}`}
              className="journal-archive-card"
              data-cursor="view"
            >
              <div className="journal-archive-card__media">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
              <div className="journal-meta-line">
                <span>{item.category}</span>
                <span className="journal-meta-line__date">{item.date}</span>
              </div>
              <h3 className="journal-archive-card__title">{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
