export default function Header() {
  const navLinks = [
    { name: "What I Do", href: "/#what-i-do" },
    { name: "Tools", href: "/#tools" },
    { name: "Projects", href: "/#projects" },
    { name: "Clients", href: "/#clients" },
    { name: "About Me", href: "/#about" },
    // { name: "Testimonials", href: "/#testimonials" },
  ];

  return (
    <header className="header">
      <nav className="nav-container">
        <a href="/" className="nav-logo">
          Michael Perry
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
        </ul>
        <a href="/contact" className="nav-contact-btn">
          Contact Me
        </a>
      </nav>
    </header>
  );
}
