import { Clock, Loader2, Power, Radio, Unplug, CircleAlert } from 'lucide-react';

export type ConnectionStatus = 'connecting' | 'waiting' | 'live' | 'disconnected' | 'error';

interface StatusBarProps {
  status: ConnectionStatus;
  code: string;
  onDisconnect: () => void;
}

const states = {
  connecting: { icon: Loader2, label: 'Connecting…' },
  waiting: { icon: Clock, label: 'Waiting for host…' },
  live: { icon: Radio, label: 'Active' },
  disconnected: { icon: Unplug, label: 'Disconnected' },
  error: { icon: CircleAlert, label: 'Connection error' },
};

export default function StatusBar({ status, code, onDisconnect }: StatusBarProps) {
  const { icon: Icon, label } = states[status];

  return (
    <header className="status-bar">
      <span className="wordmark">my-aether</span>
      <span className="status" role="status" data-state={status}>
        <Icon size={16} className={status === 'connecting' ? 'motion-safe:animate-spin' : ''} />
        {label}
      </span>
      <span className="session-number"><span>Session </span>{code}</span>
      {status === 'live' && (
        <button className="disconnect" onClick={onDisconnect} aria-label="Disconnect">
          <Power size={16} /> <span>Disconnect</span>
        </button>
      )}
    </header>
  );
}
