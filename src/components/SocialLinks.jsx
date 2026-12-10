import { Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
export default function SocialLinks({ size = 20 }) {
  const links = [
    { href: profile.github, label: 'GitHub', Icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
  ];
  return (
    <div className="flex gap-3">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="grid h-11 w-11 place-items-center rounded-lg border border-line text-mist transition hover:border-electric hover:text-electric"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}
