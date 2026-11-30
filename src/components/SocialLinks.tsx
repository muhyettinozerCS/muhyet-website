import React from "react";
import { GithubIcon, LinkedinIcon, InstagramIcon, XIcon } from "./BrandIcons";
import { Mail } from "lucide-react";

export const EMAIL = "muhyettinozer@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/muhyettinozerCS", Icon: GithubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/muhyettinozer", Icon: LinkedinIcon },
  { label: "Instagram", href: "https://instagram.com/muhyettinozer", Icon: InstagramIcon },
  { label: "X (Twitter)", href: "https://twitter.com/muhyettinozer", Icon: XIcon },
];

type SocialLinksProps = {
  className?: string;
  withEmail?: boolean;
};

const SocialLinks: React.FC<SocialLinksProps> = ({ className = "", withEmail = true }) => (
  <div className={`flex items-center gap-1 ${className}`}>
    {socials.map(({ label, href, Icon }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
      >
        <Icon size={18} />
      </a>
    ))}
    {withEmail && (
      <a
        href={`mailto:${EMAIL}`}
        aria-label="E-posta"
        title="E-posta"
        className="rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
      >
        <Mail size={18} />
      </a>
    )}
  </div>
);

export default SocialLinks;
