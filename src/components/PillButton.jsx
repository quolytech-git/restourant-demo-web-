import { Link } from 'react-router-dom';
import './PillButton.css';

export default function PillButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'outline',
  compact = false,
  children,
  className = '',
  showDot = true,
  ...rest
}) {
  const classes = `pill-btn pill-btn--${variant} ${compact ? 'pill-btn--compact' : ''} ${className}`.trim();

  const inner = (
    <>
      {showDot && <span className="pill-btn__dot" aria-hidden="true" />}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {inner}
    </button>
  );
}
