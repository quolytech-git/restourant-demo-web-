import { motion } from 'framer-motion';
import { ASSETS } from '../data/assets';
import {
  BELIEF_PILLARS,
  STORY_TIMELINE,
  TEAM_MEMBERS,
} from '../data/storyData';
import ScrollRevealQuote from '../components/ScrollRevealQuote';
import './StoryPage.css';

const STORY_QUOTE_SEGMENTS = [
  { text: 'In 1962' },
  { text: 'Nonna Lule', italic: true },
  {
    text: 'borrowed money from every cousin she had, built a stone hearth on Rruga Mustafa Matohiti in Tirana and shaped it',
  },
  { text: 'brick by brick.', italic: true },
  {
    text: 'Sixty-four years later the same dome is still burning, and her grandson still stretches every dough by hand.',
  },
];

export default function StoryPage() {
  return (
    <main className="story-page">
      <header className="story-hero">
        <div className="story-hero__copy">
          <p className="eyebrow">(STORY)&nbsp;&nbsp;RRUGA MUSTAFA MATOHITI, SINCE 1962</p>
          <h1 className="h1-hero">
            Three generations,
            <br />
            one <span className="serif-italic">fire.</span>
          </h1>
        </div>

        <motion.div
          className="story-hero__arch"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={ASSETS.storyHeroOven}
            alt="Oak logs burning inside the Brumi dome"
          />
        </motion.div>
      </header>

      <section className="story-quote-band" aria-label="Our heritage">
        <ScrollRevealQuote
          segments={STORY_QUOTE_SEGMENTS}
          className="manifesto__quote"
        />
      </section>

      <section className="story-timeline" aria-label="Timeline">
        <div className="story-timeline__header">
          <div className="story-timeline__title-group">
            <p className="eyebrow">(TIMELINE)</p>
            <h2 className="h2-display">
              Sixty-four years, <span className="serif-italic">one flame.</span>
            </h2>
          </div>
          <p className="body-copy story-timeline__note">
            Three generations, one recipe, and an oven that has never gone
            fully cold. Keep scrolling.
          </p>
        </div>

        <div className="story-timeline__list">
          {STORY_TIMELINE.map((item) => (
            <motion.article
              key={item.year}
              className="story-milestone"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="story-milestone__year">{item.year}</span>
              <div className="story-milestone__copy">
                <h3 className="h3-card">{item.title}</h3>
                <p className="body-copy">{item.copy}</p>
              </div>
              <div className="story-milestone__img">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="story-team" aria-label="The team">
        <div className="story-team__head">
          <p className="eyebrow">(THE HANDS)</p>
          <h2 className="h2-display">
            The people behind <span className="serif-italic">the peel.</span>
          </h2>
        </div>

        <div className="story-team__grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-card__img">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <h3 className="team-card__name">{member.name}</h3>
              <span className="eyebrow">{member.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="story-beliefs" aria-label="Our beliefs">
        {BELIEF_PILLARS.map((pillar) => (
          <article key={pillar.number} className="belief-pillar">
            <span className="eyebrow">{pillar.number}</span>
            <h3 className="h3-card">{pillar.title}</h3>
            <p className="body-copy">{pillar.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
