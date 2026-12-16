import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import './MenuPage.css';

export default function MenuPage() {
  const [activeCat, setActiveCat] = useState('rosse');
  const [hoveredDish, setHoveredDish] = useState(null);

  const scrollToCategory = (id) => {
    setActiveCat(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="menu-page">
      <header className="menu-hero">
        <div className="menu-hero__left">
          <p className="eyebrow">(MENU)&nbsp;&nbsp;RRUGA MUSTAFA MATOHITI, TIRANA</p>
          <h1 className="h1-hero">
            The <span className="serif-italic">menu.</span>
          </h1>
        </div>
        <p className="body-copy menu-hero__note">
          Everything leaves the oven at 485°. Nothing sits under a heat lamp.
        </p>
      </header>

      <nav className="menu-tabs" aria-label="Menu categories">
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => scrollToCategory(cat.id)}
            className={`menu-tab ${activeCat === cat.id ? 'menu-tab--active' : ''}`}
          >
            {cat.title}
          </button>
        ))}
      </nav>

      <div className="menu-categories">
        {MENU_CATEGORIES.map((cat) => {
          const items = MENU_ITEMS.filter((i) => i.categoryId === cat.id);
          return (
            <section
              key={cat.id}
              id={cat.id}
              className="menu-category"
              aria-labelledby={`cat-${cat.id}`}
            >
              <div className="menu-category__head">
                <div className="menu-category__title-group">
                  <span className="eyebrow">({cat.number})</span>
                  <h2 id={`cat-${cat.id}`} className="menu-category__title">
                    {cat.title}
                  </h2>
                </div>
                <p className="body-copy">{cat.subtitle}</p>
              </div>

              <div>
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/menu/${item.slug}`}
                    className="menu-row"
                    data-cursor="taste"
                    onMouseEnter={() => setHoveredDish(item)}
                    onMouseLeave={() => setHoveredDish(null)}
                  >
                    <span className="menu-row__num">{item.number}</span>
                    <h3 className="menu-row__name">{item.name}</h3>
                    <span className="menu-row__ingredients">
                      {item.ingredients}
                    </span>
                    <span className="menu-row__price">{item.price}</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <AnimatePresence>
        {hoveredDish && (
          <motion.div
            key={hoveredDish.slug}
            className="menu-hover-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.92, rotate: -1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={hoveredDish.hoverImage} alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
