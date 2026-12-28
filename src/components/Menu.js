const links = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
];

const social = [
  { href: "https://www.linkedin.com/in/andvini/", label: "LinkedIn", icon: "img/linkedin.svg" },
  { href: "https://github.com/andrevinicius201?tab=repositories", label: "GitHub", icon: "img/github.svg" },
];

export default function Menu() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="shrink-0 font-bold tracking-tight">
          <span className="hidden sm:inline">André Vinícius</span>
          <span className="sm:hidden">AV</span>
        </a>

        <ul className="flex items-center gap-4 text-sm font-medium sm:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-muted transition-colors hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
          {social.map((s) => (
            <li key={s.href} className="hidden sm:block">
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="block opacity-70 transition-opacity hover:opacity-100">
                <img src={s.icon} alt="" className="h-6 w-6" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
