import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, MessageCircle } from 'lucide-react';
import { profile } from '../data/profile';
import './Footer.css';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const { contacts } = profile;

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <p className="footer-brand__name text-gradient-tech">{profile.shortName}</p>
              <p className="footer-brand__role">
                {profile.role} &amp; {profile.secondaryRole}
              </p>
              <p className="footer-brand__loc">{profile.location}</p>
            </div>

            <div className="footer-links">
              {['About', 'Education', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              ))}
            </div>

            <div className="footer-socials">
              <a
                href={contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-btn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={contacts.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="footer-social-btn"
              >
                <Github size={16} />
              </a>
              <a
                href={contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer-social-btn"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {profile.fullName} — Personal Portfolio.</p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`back-to-top ${showTop ? 'back-to-top--visible' : ''}`}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
