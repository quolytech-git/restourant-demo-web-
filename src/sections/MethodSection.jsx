import { METHOD_STEPS } from '../data/storyData';
import './MethodSection.css';

export default function MethodSection() {
  return (
    <section className="method-section" aria-label="The ritual">
      <div className="method-intro">
        <div className="method-intro__left">
          <p className="eyebrow">(03)&nbsp;&nbsp;THE METHOD</p>
          <h2 className="h2-display">
            Four steps,
            <br />
            <span className="serif-italic">no shortcuts.</span>
          </h2>
        </div>
        <p className="body-copy method-intro__note">
          The same four steps since 1962. Scroll and each one slides over the
          last.
        </p>
      </div>

      <div className="method-stack">
        {METHOD_STEPS.map((step, idx) => (
          <article
            key={step.index}
            className="method-card"
            style={{
              top: `calc(88px + ${idx * 36}px)`,
              zIndex: idx + 1,
            }}
          >
            <div className="method-card__left">
              <span className="method-card__index">{step.index}</span>
              <span className="method-card__numeral" aria-hidden="true">
                {step.numeral}
              </span>
              <div className="method-card__copy">
                <h3 className="method-card__title">{step.title}</h3>
                <p className="body-copy">{step.body}</p>
              </div>
            </div>

            <div className="method-card__meta">
              <p className="eyebrow">{step.meta}</p>
            </div>

            <div className="method-card__arch">
              <img src={step.image} alt={step.alt} loading="lazy" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
