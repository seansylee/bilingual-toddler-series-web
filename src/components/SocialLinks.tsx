import { site, type SocialLink } from '../config/site';
import { InstagramIcon, YouTubeIcon } from './Icons';

const icons = { youtube: YouTubeIcon, instagram: InstagramIcon } as const;

interface Props {
  variant?: 'icon' | 'pill';
  className?: string;
}

export function SocialLinks({ variant = 'icon', className = '' }: Props) {
  return (
    <ul className={`social social--${variant} ${className}`}>
      {(site.social as readonly SocialLink[]).map((s) => {
        const Icon = icons[s.id];
        const content = (
          <>
            <Icon size={variant === 'pill' ? 22 : 18} />
            {variant === 'pill' ? (
              <span className="social__text">
                <strong>{s.label}</strong>
                <small>{s.url ? s.handle : 'Coming soon'}</small>
              </span>
            ) : (
              <span className="sr-only">{s.url ? s.label : `${s.label} (coming soon)`}</span>
            )}
          </>
        );
        return (
          <li key={s.id}>
            {s.url ? (
              <a className={`social__link social__link--${s.id}`} href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}>
                {content}
              </a>
            ) : (
              <span className="social__link social__link--pending" title={`${s.label} — coming soon`} aria-disabled="true">
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
