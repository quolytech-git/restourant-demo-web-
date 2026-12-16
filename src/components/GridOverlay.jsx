import './GridOverlay.css';

export default function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden="true">
      <div className="grid-overlay__col" />
      <div className="grid-overlay__col" />
      <div className="grid-overlay__col" />
      <div className="grid-overlay__col" />
    </div>
  );
}
