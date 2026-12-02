import { Github, Linkedin, Mail } from 'lucide-react';
import ActionLink from './ActionLink';

export default function Footer({ profile, onNotify }) {
  const year = new Date().getFullYear();
  const mailUrl = profile.social.email.address
    ? `mailto:${profile.social.email.address}`
    : '';

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-tagline">{profile.footer.tagline}</p>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <ActionLink
              url={profile.social.github.url}
              className="btn btn-ghost btn-sm"
              ariaLabel="GitHub profile"
              unconfiguredHint="GitHub URL can be set in src/data/profile.js."
              onNotify={onNotify}
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </ActionLink>

            <ActionLink
              url={profile.social.linkedin.url}
              className="btn btn-ghost btn-sm"
              ariaLabel="LinkedIn profile"
              unconfiguredHint="LinkedIn URL can be set in src/data/profile.js."
              onNotify={onNotify}
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </ActionLink>

            <ActionLink
              url={mailUrl}
              className="btn btn-ghost btn-sm"
              ariaLabel="Send email"
              unconfiguredHint="Email address can be configured in src/data/profile.js."
              onNotify={onNotify}
            >
              <Mail size={15} aria-hidden="true" />
              <span>Email</span>
            </ActionLink>
          </div>

          <p className="footer-copy">
            &copy; {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
