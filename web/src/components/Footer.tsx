import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="colophon">
      <span>my-aether / Terminal sharing</span>
      <span className="hatch" aria-hidden="true" />
      <nav className="site-links" aria-label="Footer">
        <a href="https://github.com/ishwarsuthar18/my-aether">
          GitHub <ArrowUpRight size={14} />
        </a>
        <Link to="/term">Web client</Link>
        <a href="#hero">Top <ArrowUp size={14} /></a>
      </nav>
    </footer>
  );
}
