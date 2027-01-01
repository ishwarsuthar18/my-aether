import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import CodeInput from '../components/CodeInput';
import { isValidSessionCode } from '../types';
import { ArrowRight, ChevronDown } from 'lucide-react';
import TerminalMockup from '../components/TerminalMockup';

function ConnectTerminal() {
  const [code, setCode] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const navigate = useNavigate();
  const isComplete = isValidSessionCode(code);

  // The terminal page owns the connection and performs the only join.
  const handleSubmit = useCallback(() => {
    if (isValidSessionCode(code)) {
      navigate(`/term/${code}`);
    }
  }, [code, navigate]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  }, [handleSubmit]);

  return (
    <section className="spread join" id="hero">
      <TerminalMockup />
      <div className="cover-copy">
        <h1>Join a <br /><em>session.</em></h1>
        <p className="lede">Enter the six-digit code from your host.</p>
        <div className="entry" onKeyDown={handleKeyDown}>
          <CodeInput value={code} onChange={setCode} />
          <button className="button" onClick={handleSubmit} disabled={!isComplete}>
            Connect to terminal <ArrowRight size={18} />
          </button>
          {isComplete && <p className="hint">Press Enter to connect</p>}
        </div>
        <div className="help">
          <button onClick={() => setShowHelp(!showHelp)} aria-expanded={showHelp} aria-controls="code-help">
            Where do I find my code? <ChevronDown size={17} />
          </button>
          <p id="code-help" hidden={!showHelp}>
            Ask your host to run <code>aether share</code> in their terminal and send you the code it prints.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ConnectTerminal;
