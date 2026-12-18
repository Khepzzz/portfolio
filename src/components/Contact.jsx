import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Radio,
  Send,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import SpotlightCard from './SpotlightCard';
import './Contact.css';

const TOPICS = ['Web Application', 'Automation / Bot', 'UI/UX Design', 'Collaboration'];

export default function Contact() {
  const [ref, visible] = useReveal();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');

  const { contacts } = profile;

  const copyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard permission is unavailable
    }
  };

  const buildComposedText = () => {
    const intro = senderName.trim()
      ? `Halo David, saya ${senderName.trim()} (Topik: ${topic}).`
      : `Halo David, saya ingin berdiskusi tentang ${topic}.`;
    const body = message.trim() || 'Saya tertarik untuk berdiskusi lebih lanjut mengenai project/kolaborasi.';
    return `${intro}\n\n${body}`;
  };

  const whatsappComposeUrl = `${contacts.whatsappUrl}?text=${encodeURIComponent(buildComposedText())}`;
  const gmailPrefillUrl = `${contacts.gmailCompose}&su=${encodeURIComponent(
    `[${topic}] Inquiry from ${senderName.trim() || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(buildComposedText())}`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="container container--narrow">
        <SectionHeader
          label="Contact"
          title="Comms Uplink"
          subtitle="Send a pre-formatted message directly via WhatsApp or Email, or connect on my developer channels."
        />

        {/* Uplink Status Banner */}
        <div className="uplink-banner">
          <div className="uplink-banner__left">
            <Radio size={15} />
            <span>UPLINK_STATUS // ONLINE &amp; RESPONSIVE</span>
          </div>
          <span className="uplink-banner__loc">JEPARA, ID (UTC+7)</span>
        </div>

        {/* Interactive Quick Uplink Composer */}
        <SpotlightCard beam className="uplink-composer">
          <div className="composer-topbar">
            <div className="composer-title">
              <Terminal size={14} />
              <span>quick_uplink.sh — Direct Message Builder</span>
            </div>
            <span className="composer-badge">NO_BACKEND_REQUIRED</span>
          </div>

          <div className="composer-body">
            <div className="composer-row">
              <div className="composer-field">
                <label htmlFor="uplink-name">YOUR NAME</label>
                <input
                  id="uplink-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Andi / HR Team"
                />
              </div>

              <div className="composer-field">
                <label>TOPIC</label>
                <div className="topic-chips">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`topic-chip ${topic === t ? 'topic-chip--active' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="composer-field">
              <label htmlFor="uplink-msg">MESSAGE PAYLOAD</label>
              <textarea
                id="uplink-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a brief message about your project, idea, or opportunity..."
              />
            </div>

            <div className="composer-actions">
              <a
                href={whatsappComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber"
              >
                <MessageCircle size={16} />
                <span>Send via WhatsApp</span>
              </a>

              <a
                href={gmailPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-tech"
              >
                <Send size={15} />
                <span>Open in Gmail</span>
              </a>
            </div>
          </div>
        </SpotlightCard>

        <div className="contact-primary">
          <SpotlightCard className="contact-card">
            <div className="contact-card__top">
              <span className="channel-tag channel-tag--violet">[PRIMARY_MAIL]</span>
              <span className="channel-status">ACTIVE</span>
            </div>

            <div className="contact-card__head">
              <div className="contact-icon contact-icon--violet">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="contact-card__title">Email</h3>
                <p className="contact-card__sub">{contacts.email}</p>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={contacts.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--violet"
              >
                <span>Open Compose</span>
                <ExternalLink size={14} />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className={`contact-btn contact-btn--copy ${copied ? 'contact-btn--copied' : ''}`}
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </SpotlightCard>

          <SpotlightCard className="contact-card">
            <div className="contact-card__top">
              <span className="channel-tag channel-tag--emerald">[DIRECT_CHAT]</span>
              <span className="channel-status">FAST_REPLY</span>
            </div>

            <div className="contact-card__head">
              <div className="contact-icon contact-icon--emerald">
                <MessageCircle size={20} />
              </div>
              <div>
                <h3 className="contact-card__title">WhatsApp</h3>
                <p className="contact-card__sub">{contacts.whatsappNumber}</p>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--emerald"
              >
                <span>Start Chat</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </SpotlightCard>
        </div>

        <div className="contact-socials">
          <SpotlightCard
            as="a"
            href={contacts.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-row"
          >
            <div className="social-row__left">
              <Linkedin size={20} color="#38bdf8" />
              <div>
                <p className="social-row__title">LinkedIn</p>
                <p className="social-row__handle">{contacts.linkedinHandle}</p>
              </div>
            </div>
            <ExternalLink size={16} className="social-row__arrow" />
          </SpotlightCard>

          <SpotlightCard
            as="a"
            href={contacts.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-row"
          >
            <div className="social-row__left">
              <Github size={20} color="#c4b5fd" />
              <div>
                <p className="social-row__title">GitHub</p>
                <p className="social-row__handle">{contacts.githubHandle}</p>
              </div>
            </div>
            <ExternalLink size={16} className="social-row__arrow" />
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
