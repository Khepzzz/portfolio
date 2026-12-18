import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Copy,
  FolderGit2,
  Github,
  Linkedin,
  MessageCircle,
  Search,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import './CommandPalette.css';

export default function CommandPalette({ open, onClose, onInspectProject }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const sections = [
      { id: 'sec-top', group: 'Navigate', title: 'Back to Top', sub: 'Hero Overview', icon: Compass, href: '#' },
      { id: 'sec-about', group: 'Navigate', title: 'About Me', sub: 'identity.json & Profile', icon: Compass, href: '#about' },
      { id: 'sec-education', group: 'Navigate', title: 'Education', sub: 'Academic Changelog', icon: Compass, href: '#education' },
      { id: 'sec-projects', group: 'Navigate', title: 'Projects', sub: 'Featured Systems & Apps', icon: Compass, href: '#projects' },
      { id: 'sec-skills', group: 'Navigate', title: 'Skills & Console', sub: 'Interactive Cyber Terminal', icon: Compass, href: '#skills' },
      { id: 'sec-contact', group: 'Navigate', title: 'Contact & Uplink', sub: 'Quick Message Composer', icon: Compass, href: '#contact' },
    ];

    const projectItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Inspect System',
      title: p.title,
      sub: `${p.category} • ${p.tech.slice(0, 3).join(', ')}`,
      badge: p.mode === 'architecture' ? 'BLUEPRINT' : 'INSPECT',
      icon: FolderGit2,
      project: p,
    }));

    const actions = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? 'Email Copied to Clipboard!' : `Copy Email (${profile.contacts.email})`,
        sub: 'Clipboard action',
        badge: 'COPY',
        icon: Copy,
        action: 'copy-email',
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        title: 'Open GitHub Profile',
        sub: profile.contacts.githubHandle,
        badge: 'EXTERNAL',
        icon: Github,
        external: profile.contacts.githubUrl,
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        title: 'Open LinkedIn Profile',
        sub: profile.contacts.linkedinHandle,
        badge: 'EXTERNAL',
        icon: Linkedin,
        external: profile.contacts.linkedinUrl,
      },
      {
        id: 'act-wa',
        group: 'Quick Actions',
        title: 'Chat via WhatsApp',
        sub: profile.contacts.whatsappNumber,
        badge: 'EXTERNAL',
        icon: MessageCircle,
        external: profile.contacts.whatsappUrl,
      },
    ];

    const all = [...projectItems, ...sections, ...actions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query, copiedEmail]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  const executeItem = async (item) => {
    if (!item) return;
    if (item.project) {
      onClose();
      onInspectProject(item.project);
      return;
    }
    if (item.href) {
      onClose();
      if (item.href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    if (item.action === 'copy-email') {
      try {
        await navigator.clipboard.writeText(profile.contacts.email);
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          onClose();
        }, 700);
      } catch {
        onClose();
      }
    }
  };

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (items.length ? (c + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (items.length ? (c - 1 + items.length) % items.length : 0));
      } else if (e.key === 'Enter' && items[cursor]) {
        e.preventDefault();
        executeItem(items[cursor]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, items, cursor, onClose]);

  if (!open) return null;

  let lastGroup = '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      className="cmdk-overlay"
    >
      <div onClick={(e) => e.stopPropagation()} className="cmdk-dialog">
        <div className="cmdk-search-bar">
          <Search size={17} className="cmdk-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, inspect a project, or run an action..."
            className="cmdk-input"
          />
          <button type="button" onClick={onClose} className="cmdk-esc">
            ESC
          </button>
        </div>

        <div className="cmdk-list">
          {items.length === 0 ? (
            <div className="cmdk-empty">No matching command for &quot;{query}&quot;</div>
          ) : (
            items.map((item, idx) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {showGroup && <div className="cmdk-group-label">{item.group}</div>}
                  <button
                    type="button"
                    onMouseEnter={() => setCursor(idx)}
                    onClick={() => executeItem(item)}
                    className={`cmdk-item ${idx === cursor ? 'cmdk-item--active' : ''}`}
                  >
                    <div className="cmdk-item__left">
                      <span className="cmdk-item__icon">
                        <Icon size={15} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <p className="cmdk-item__title">{item.title}</p>
                        <p className="cmdk-item__sub">{item.sub}</p>
                      </div>
                    </div>
                    <span className="cmdk-item__badge">
                      {item.badge || <ArrowUpRight size={13} />}
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="cmdk-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> Select • <kbd>Enter</kbd> Open
          </span>
          <span>QUICK_COMMAND_PALETTE</span>
        </div>
      </div>
    </div>
  );
}
