import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import TerminalMockup from '../components/TerminalMockup';

const installCommands = {
  Windows: 'npm install -g aether-cli-agent',
  macOS: 'coming soon for mac ...',
  Linux: 'coming soon for linux ...',
} as const;

type Platform = keyof typeof installCommands;

function Command({ command, prompt = '$' }: { command: string; prompt?: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="command">
      <code><span aria-hidden="true">{prompt} </span>{command}</code>
      <button onClick={copy} aria-label={copied ? 'Copied' : 'Copy command'} aria-live="polite">
        {copied ? <Check size={18} aria-hidden="true" /> : 'Copy'}
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="cover">
      <div className="spread">
        <TerminalMockup />
        <div className="cover-copy">
          <h1>A terminal <br /><em>for two.</em></h1>
          <p className="lede">
            With the <a href="#how">agent installed</a>, run this command.
            Send the six-digit code to a friend so they can join from a browser.
          </p>
          <Command command="aether share" />
          <Link className="text-link" to="/term">I have a code <ArrowRight size={20} /></Link>
        </div>
      </div>
      <div className="folio">
        <span>my-aether / Terminal sharing</span>
        <span className="hatch" aria-hidden="true" />
        <a href="#cta">Get started <ArrowDown size={16} /></a>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const [selectedOS, setSelectedOS] = useState<Platform>('Windows');

  return (
    <section className="guide" id="how">
      <h2>How it <em>works.</em></h2>
      <ol>
        <li>
          <div>
            <h3>Install the agent</h3>
            <p>Choose your operating system and run the install command in your terminal.</p>
            <div className="platforms" role="group" aria-label="Operating system">
              {(Object.keys(installCommands) as Platform[]).map(os => (
                <button key={os} aria-pressed={selectedOS === os} onClick={() => setSelectedOS(os)}>
                  {os}
                </button>
              ))}
            </div>
            <Command key={selectedOS} command={installCommands[selectedOS]}
              prompt={selectedOS === 'Windows' ? '>' : '$'} />
          </div>
        </li>
        <li>
          <div>
            <h3>Start a session</h3>
            <p>Run <code>aether share</code> and keep the terminal open. The agent will print a six-digit code.</p>
          </div>
        </li>
        <li>
          <div>
            <h3>Invite a friend</h3>
            <p>Ask them to <Link to="/term">enter the code</Link> in their browser. Only share it with someone you trust. They can run commands on your computer.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

export function Cta() {
  return (
    <section id="cta" className="invitation">
      <h2>Have a <em>code?</em></h2>
      <div className="actions">
        <a className="button" href="/term">Open web terminal <ArrowRight size={18} /></a>
        <a className="text-link" href="https://github.com/ishwarsuthar18/my-aether">
          View on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Cta />
    </>
  );
}
