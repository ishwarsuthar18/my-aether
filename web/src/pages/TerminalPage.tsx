import { Link, useParams } from 'react-router-dom';
import { isValidSessionCode } from '../types';

export default function TerminalPage() {
  const { code } = useParams();

  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-2xl font-semibold">Terminal session</h1>
      <p className="mt-4">
        {isValidSessionCode(code) ? `Session code ${code}` : 'Enter a six-digit session code.'}
      </p>
      <Link className="mt-6 inline-block underline" to="/term">Return to code entry</Link>
    </main>
  );
}
