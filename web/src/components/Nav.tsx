import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function Nav() {
  const isHome = useLocation().pathname === '/';

  return (
    <header className="masthead">
      <Link className="wordmark" to="/">my-aether</Link>
      <nav className="site-links" aria-label="Main">
        {isHome ? (
          <>
            <a className="wide-link" href="#how">How it works</a>
            <Link to="/term">Join a session</Link>
          </>
        ) : (
          <Link to="/"><ArrowLeft size={15} /> Back to home</Link>
        )}
        <a className="repo-link" href="https://github.com/ishwarsuthar18/my-aether">
          GitHub <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}
