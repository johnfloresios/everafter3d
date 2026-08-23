import { useEffect, useState } from 'react';
import './index.css';

const products = [
  { id: 1, name: 'Midnight Romance', category: 'Place Cards', crop: 'product-one', image: '/assets/midnight-romance.png' },
  { id: 2, name: 'Garden Celebration', category: 'Place Cards', crop: 'product-two', image: '/assets/garden-celebration.png' },
  { id: 3, name: 'Candlelit Elegance', category: 'Place Cards', crop: 'product-three', image: '/assets/candlelit-elegance.png' }
];

const instagramUrl = 'https://www.instagram.com/everafter3d/';

function Icon({ name, size = 20 }) {
  const paths = {
    bag: <><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    sparkle: <><path d="m12 3 1.4 4.2L18 9l-4.6 1.8L12 15l-1.4-4.2L6 9l4.6-1.8L12 3Z"/><path d="m19 15 .7 2.1L22 18l-2.3.9L19 21l-.7-2.1L16 18l2.3-.9L19 15Z"/></>,
    trash: <><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function App() {
  const [page, setPage] = useState(() => window.location.pathname === '/contact' ? 'contact' : 'home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const handlePopState = () => setPage(window.location.pathname === '/contact' ? 'contact' : 'home');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (page !== 'home') {
      window.history.pushState({}, '', `/#${id}`);
      setPage('home');
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 0);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const showContact = () => {
    setMenuOpen(false);
    window.history.pushState({}, '', '/contact');
    setPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showHome = () => {
    window.history.pushState({}, '', '/');
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <header className="header">
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); showHome(); }} aria-label="EverAfter3D home"><span>EVERAFTER</span><b>3D</b></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo('work')}>Our work</button>
          <button onClick={() => scrollTo('about')}>About us</button>
          <button onClick={showContact}>Contact</button>
          <a className="nav-social" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="EverAfter3D on Instagram"><Icon name="instagram" size={16} /> Instagram</a>
        </nav>
        <span className="header-spacer" aria-hidden="true" />
      </header>

      {page === 'home' ? <main id="top">
        <section className="hero">
          <img src="/assets/garden-celebration.png" alt="Elegant wedding table with personalized champagne glass place cards" />
          <div className="hero-overlay" />
          <div className="hero-content reveal">
            <p className="eyebrow">Designed for the details</p>
            <h1>3D printed wedding<br/><em>place cards.</em></h1>
            <p className="hero-copy">Personalized markers for wine glasses, champagne flutes, and table settings—3D printed to make every place feel considered.</p>
            <button className="primary-button" onClick={showContact}>Start a conversation <Icon name="arrow" size={18} /></button>
          </div>
        </section>

        <section className="collection section" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">Our work</p><h2>Simple details, beautifully made</h2></div>
            <p>Custom 3D-printed pieces that give every guest an elegant place at your table.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-image ${product.crop}`}>
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <div><p>{product.category}</p><h3>{product.name}</h3></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="about">
          <div className="story-image"><img src="/assets/candlelit-elegance.png" alt="Candlelit wedding table with personalized champagne glass place cards"/></div>
          <div className="story-content">
            <p className="eyebrow">About us</p>
            <h2>Small details,<br/><em>lasting impressions.</em></h2>
            <p>EverAfter3D creates refined, personalized place cards for modern weddings. Every piece is designed digitally and precision 3D printed for a clean, consistent finish.</p>
            <p>Each place card is made to order in our studio, carefully finished by hand, and created to feel at home on your table.</p>
            <button className="text-link" onClick={showContact}>Get in touch <Icon name="arrow" size={17}/></button>
          </div>
        </section>

        <section className="instagram-feature" aria-labelledby="instagram-heading">
          <div className="instagram-heading">
            <div>
              <p className="eyebrow">Follow along</p>
              <h2 id="instagram-heading">Details worth <em>sharing.</em></h2>
              <p className="instagram-copy">Real celebrations, fresh designs, and a closer look at the details we create.</p>
            </div>
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              <span className="instagram-mark"><Icon name="instagram" size={18} /></span>
              <span>Follow @everafter3d</span>
              <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="instagram-grid">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="View EverAfter3D on Instagram">
              <img src="/assets/midnight-romance.png" alt="Purple and black wedding table with personalized place cards" />
              <span className="instagram-overlay"><small>Midnight romance</small><Icon name="instagram" size={18} /></span>
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="View EverAfter3D on Instagram">
              <img src="/assets/garden-celebration.png" alt="Garden-inspired wedding table with personalized place cards" />
              <span className="instagram-overlay"><small>Garden celebration</small><Icon name="instagram" size={18} /></span>
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="View EverAfter3D on Instagram">
              <img src="/assets/candlelit-elegance.png" alt="Candlelit red rose wedding table with personalized place cards" />
              <span className="instagram-overlay"><small>Candlelit elegance</small><Icon name="instagram" size={18} /></span>
            </a>
          </div>
        </section>

        <section className="cta" id="contact">
          <div><p className="eyebrow">Contact</p><h2>Elevate every place setting.</h2><p>Personalized 3D-printed details designed to make your wedding tables unforgettable.</p></div>
          <button className="contact-link" onClick={showContact}>Send us a message <Icon name="arrow" size={16}/></button>
        </section>
      </main> : <main className="contact-page" id="top">
        <section className="contact-intro">
          <div>
            <p className="eyebrow">Contact</p>
            <h1>Let’s create something <em>personal.</em></h1>
            <p>Planning your place settings or looking for something custom? Tell us a little about your celebration and we’ll be in touch.</p>
          </div>
          <div className="contact-links"><a href="mailto:everafter3d@gmail.com">everafter3d@gmail.com</a><a href={instagramUrl} target="_blank" rel="noreferrer"><Icon name="instagram" size={16}/> @everafter3d</a></div>
        </section>
        <section className="contact-form-wrap">
          <form className="contact-form" action="https://formsubmit.co/everafter3d@gmail.com" method="POST">
            <input type="hidden" name="_subject" value="New EverAfter3D website inquiry" />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" className="form-honey" tabIndex="-1" autoComplete="off" />
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </div>
            <div className="form-field form-field-wide">
              <label htmlFor="event-date">Event date <span>Optional</span></label>
              <input id="event-date" name="event_date" type="date" />
            </div>
            <div className="form-field form-field-wide">
              <label htmlFor="message">How can we help?</label>
              <textarea id="message" name="message" rows="6" required placeholder="Tell us about your event, quantities, or custom ideas." />
            </div>
            <button className="primary-button form-submit" type="submit">Send inquiry <Icon name="arrow" size={18} /></button>
          </form>
        </section>
      </main>}

      <footer>
        <a className="brand light" href="/" onClick={(event) => { event.preventDefault(); showHome(); }}><span>EVERAFTER</span><b>3D</b></a>
        <nav><a href="/#work" onClick={(event) => { event.preventDefault(); scrollTo('work'); }}>Our work</a><a href="/#about" onClick={(event) => { event.preventDefault(); scrollTo('about'); }}>About</a><a href="/contact" onClick={(event) => { event.preventDefault(); showContact(); }}>Contact</a><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={14}/></a></nav>
        <small>© 2026 EverAfter3D</small>
      </footer>

      {menuOpen && <><div className="scrim" onClick={() => setMenuOpen(false)}/><aside className="mobile-drawer"><button className="icon-button close" onClick={() => setMenuOpen(false)}><Icon name="close"/></button><a className="brand"><span>EVERAFTER</span><b>3D</b></a><nav><button onClick={() => scrollTo('work')}>Our work</button><button onClick={() => scrollTo('about')}>About us</button><button onClick={showContact}>Contact</button><a className="drawer-social" href={instagramUrl} target="_blank" rel="noreferrer"><Icon name="instagram" size={18}/> Instagram</a></nav></aside></>}
    </div>
  );
}
