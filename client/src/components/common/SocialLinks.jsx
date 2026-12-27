import { useState } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <polygon points="10,9 15.5,12 10,15" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Reusable social media icon bar.
 * - WhatsApp always opens the real business number (+91 7906681573).
 * - Instagram, Facebook & YouTube open their live URLs once added in Owner Console (/admin).
 *   Until then, they remain cleanly visible and show a gentle inline "coming soon" note on click.
 */
export default function SocialLinks({ light = true, className = '', showLabel = false, includeEmail = true }) {
  const { config } = useSiteConfig();
  const [notice, setNotice] = useState('');

  const email = config.businessEmail || 'bhuladajyu@gmail.com';
  const items = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber),
      icon: MessageCircle,
      live: true,
    },
    ...(includeEmail && email
      ? [
          {
            id: 'email',
            label: 'Email',
            url: `mailto:${email}`,
            icon: Mail,
            live: true,
          },
        ]
      : []),
    {
      id: 'instagram',
      label: 'Instagram',
      url: config.socialLinks?.instagram || '',
      icon: InstagramIcon,
      live: /^https?:\/\//i.test(config.socialLinks?.instagram || ''),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: config.socialLinks?.facebook || '',
      icon: FacebookIcon,
      live: /^https?:\/\//i.test(config.socialLinks?.facebook || ''),
    },
    ...((config.socialLinks?.youtube || '')
      ? [
          {
            id: 'youtube',
            label: 'YouTube',
            url: config.socialLinks.youtube,
            icon: YouTubeIcon,
            live: /^https?:\/\//i.test(config.socialLinks.youtube),
          },
        ]
      : []),
  ];

  const handlePending = (label) => {
    setNotice(`${label} link coming soon — add anytime in Owner Console.`);
    setTimeout(() => setNotice(''), 3200);
  };

  const baseCls = light
    ? 'border-cream/25 bg-cream/10 text-cream hover:border-gold-light hover:bg-gold hover:text-forest-deep'
    : 'border-forest/20 bg-cream-soft text-forest hover:border-geru hover:bg-geru hover:text-cream';

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          if (item.live) {
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
                className={`inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  showLabel ? 'px-3.5 py-2 text-xs font-semibold' : 'h-10 w-10'
                } ${baseCls}`}
              >
                <Icon className="h-4 w-4" />
                {showLabel && <span>{item.label}</span>}
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handlePending(item.label)}
              aria-label={`${item.label} (link coming soon)`}
              title={`${item.label} — link coming soon`}
              className={`inline-flex items-center justify-center gap-2 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                showLabel ? 'px-3.5 py-2 text-xs font-semibold' : 'h-10 w-10'
              } ${baseCls}`}
            >
              <Icon className="h-4 w-4" />
              {showLabel && <span>{item.label}</span>}
            </button>
          );
        })}
      </div>

      {notice && (
        <p
          role="status"
          className={`mt-2 text-[11px] font-medium ${
            light ? 'text-gold-light' : 'text-geru'
          }`}
        >
          {notice}
        </p>
      )}
    </div>
  );
}
