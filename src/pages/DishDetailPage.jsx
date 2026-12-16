import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MENU_ITEMS } from '../data/menuData';
import PillButton from '../components/PillButton';
import './DishDetailPage.css';

export default function DishDetailPage() {
  const { slug } = useParams();
  const dish =
    MENU_ITEMS.find((item) => item.slug === slug) || MENU_ITEMS[0];

  const related = MENU_ITEMS.filter((item) => item.slug !== dish.slug).slice(
    0,
    3
  );

  return (
    <main className="dish-page">
      <header className="dish-hero">
        <div className="dish-hero__topbar">
          <Link to="/menu" className="dish-hero__back">
            ← BACK TO THE MENU
          </Link>
          <span className="eyebrow">{dish.number}</span>
        </div>

        <div className="dish-hero__stage">
          <div
            className="dish-hero__glow"
            style={{ background: dish.glowColor }}
            aria-hidden="true"
          />
          <motion.h1
            className="dish-hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {dish.name}
          </motion.h1>

          <motion.div
            className="dish-hero__visual"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={dish.topDownImage} alt={dish.name} />
          </motion.div>
        </div>

        <div className="dish-hero__bottom">
          <span className="eyebrow">{dish.categoryLabel}</span>
          <p className="dish-hero__tagline">“{dish.tagline}”</p>
          <span className="dish-hero__price">{dish.price}</span>
        </div>
      </header>

      <section className="dish-details-split">
        <div className="dish-story-col">
          <p className="eyebrow">(THE STORY)</p>
          <p className="dish-story-col__text">{dish.story}</p>
        </div>

        <div className="dish-specs-col">
          <div>
            <div className="dish-spec-row">
              <span className="eyebrow-muted">INGREDIENTS</span>
              <span className="dish-spec-row__val">{dish.ingredients}</span>
            </div>
            <div className="dish-spec-row">
              <span className="eyebrow-muted">PRICE</span>
              <span className="dish-spec-row__val">{dish.price}</span>
            </div>
          </div>

          <div className="dish-dietary">
            <span className="dish-dietary__dot" aria-hidden="true" />
            <span>{dish.dietary}</span>
          </div>

          <div>
            <PillButton to="/reserve" variant="solid">
              RESERVE TO TASTE IT
            </PillButton>
          </div>
        </div>
      </section>

      <div className="dish-editorial-photo">
        <img src={dish.heroDetailImage} alt={dish.name} loading="lazy" />
      </div>

      <section aria-label="Related dishes">
        <div className="dish-related__head">
          <h2 className="h2-display">
            Try these <span className="serif-italic">next.</span>
          </h2>
          <Link to="/menu" className="journal-preview__all">
            FULL MENU →
          </Link>
        </div>

        <div className="dish-related__grid">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={`/menu/${item.slug}`}
              className="dish-related-card"
              data-cursor="taste"
            >
              <span className="eyebrow">{item.number}</span>
              <img
                src={item.topDownImage}
                alt={item.name}
                className="dish-related-card__img"
                loading="lazy"
              />
              <div className="dish-related-card__meta">
                <h3 className="h3-card" style={{ fontSize: '28px' }}>
                  {item.name}
                </h3>
                <span className="menu-row__price">{item.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
