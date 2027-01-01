import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import TerminalMockup from '../components/TerminalMockup';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="sheet">
      <Nav />
      <main className="spread missing" id="hero">
        <TerminalMockup screen="404" />
        <div className="cover-copy">
          <h1>Page <br /><em>not found.</em></h1>
          <p className="lede">Error 404. Check the address or go back to the previous page.</p>
          <div className="actions">
            <button className="text-link" onClick={() => navigate(-1)}><ArrowLeft size={17} /> Go back</button>
            <Link to="/" className="button">Back to home <ArrowRight size={17} /></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
