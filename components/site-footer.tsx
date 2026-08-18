import { profile } from '@/lib/content'

const links = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <nav aria-label="Footer" className="flex items-center gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
