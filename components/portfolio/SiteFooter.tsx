import { RiGithubLine, RiLinkedinLine } from 'react-icons/ri'
import { contactLinks } from '@/content'

type SiteFooterProps = {
  text: string
}

export function SiteFooter({ text }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="content-shell footer-inner">
        <p>© {new Date().getFullYear()} Oleg Goman</p>
        <p>{text}</p>
        <div>
          <a href={contactLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <RiGithubLine />
          </a>
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <RiLinkedinLine />
          </a>
        </div>
      </div>
    </footer>
  )
}
