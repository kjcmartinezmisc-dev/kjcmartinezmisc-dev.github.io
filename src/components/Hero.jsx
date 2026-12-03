import dayPhoto from '../assets/photo-day.jpg';
import nightPhoto from '../assets/photo-night.jpg';

export default function Hero({ theme }) {
  const night = theme === 'dark';
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid reveal">
        <div className="hero-text">
          <div className="hero-id">
            <h1>I’m Karlo <span className="full-name">Joseph </span>Martinez</h1>
            <p className="role">Software Developer &amp; AI Automation Specialist</p>
          </div>
          <p className="lead">
            Senior full stack developer with 10+ years building desktop, mobile, and backend systems for retail and
            logistics. Now adding AI automation with n8n, Make, and GoHighLevel.
          </p>
          <div className="cta">
            <a className="btn" href="#projects">See my work</a>
            <a className="btn ghost" href="#contact">Hire me</a>
          </div>
        </div>
        <div className="photo">
          <img
            src={dayPhoto}
            className={night ? 'off' : undefined}
            alt={night ? '' : 'Karlo Martinez standing by a lake in a white shirt'}
            aria-hidden={night || undefined}
            width="640"
            height="800"
          />
          <img
            className={'night' + (night ? '' : ' off')}
            src={nightPhoto}
            alt={night ? 'Karlo Martinez standing outdoors at night' : ''}
            aria-hidden={night ? undefined : true}
            width="682"
            height="1024"
          />
        </div>
      </div>
    </section>
  );
}
