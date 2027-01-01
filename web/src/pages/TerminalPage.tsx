import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StatusBar, { type ConnectionStatus } from '../components/StatusBar';
import TerminalView, { type TerminalViewHandle } from '../components/TerminalView';
import { useSignaling } from '../hooks/useSignaling';
import { useWebRTC } from '../hooks/useWebRTC';
import { isValidSessionCode, WS_URL } from '../types';
import type { SignalingMessage } from '../types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

function TerminalPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [status, setStatus] = useState<ConnectionStatus>(WS_URL ? 'connecting' : 'error');
  const [sessionEnded, setSessionEnded] = useState(false);
  const [connectionError, setConnectionError] = useState(WS_URL ? '' : 'The signaling server is not configured for this deployment.');
  const terminalViewRef = useRef<TerminalViewHandle>(null);
  const hasJoinedRef = useRef(false);
  const statusRef = useRef<ConnectionStatus>(status);

  statusRef.current = status;

  useEffect(() => {
    if (!isValidSessionCode(code)) {
      navigate('/term', { replace: true });
    }
  }, [code, navigate]);

  const handleMessage = useCallback((message: SignalingMessage) => {
    switch (message.type) {
      case 'ready':
        setStatus('waiting');
        break;
      case 'not-found':
        setConnectionError('No active session was found for this code. Please check with the host.');
        setStatus('error');
        break;
      case 'error': {
        const messageText = message.payload?.['message'];
        setConnectionError(typeof messageText === 'string' ? messageText : 'Unable to connect. Please try again.');
        setStatus('error');
        break;
      }
      case 'offer': {
        const offer = message.payload?.['offer'] as RTCSessionDescriptionInit | undefined;
        if (offer) {
          handleOfferRef.current(offer);
        }
        break;
      }
      case 'ice': {
        const candidate = message.payload?.['candidate'] as RTCIceCandidateInit | undefined;
        if (candidate) {
          handleIceCandidateRef.current(candidate);
        }
        break;
      }
      case 'peer-disconnected':
        setStatus('disconnected');
        setSessionEnded(true);
        break;
    }
  }, []);

  const { send, readyState } = useSignaling(handleMessage);

  const { dataChannel, handleOffer, handleIceCandidate, sendInput, cleanup: cleanupWebRTC } = useWebRTC(send);

  // Store refs to avoid stale closures in the message handler
  const handleOfferRef = useRef(async (offer: RTCSessionDescriptionInit) => {
    await handleOffer(offer, send);
  });
  const handleIceCandidateRef = useRef(handleIceCandidate);

  useEffect(() => {
    handleOfferRef.current = async (offer: RTCSessionDescriptionInit) => {
      await handleOffer(offer, send);
    };
  }, [handleOffer, send]);

  useEffect(() => {
    handleIceCandidateRef.current = handleIceCandidate;
  }, [handleIceCandidate]);

  // Join the session once WS is open
  useEffect(() => {
    if (readyState === WebSocket.OPEN && isValidSessionCode(code) && !hasJoinedRef.current) {
      hasJoinedRef.current = true;
      send('join', { code });
    }
  }, [readyState, code, send]);

  // Connection feedback now lives here, alongside the actual join.
  useEffect(() => {
    if (status !== 'connecting' && status !== 'waiting') return;
    const timeout = setTimeout(() => {
      setConnectionError('Connection timed out. Please check your network and try again.');
      setStatus('error');
    }, 15_000);
    return () => clearTimeout(timeout);
  }, [status]);

  // Handle DataChannel events
  useEffect(() => {
    if (!dataChannel) return;

    const handleOpen = () => {
      setStatus('live');
      
      // Trigger a fit immediately to send initial dimensions
      setTimeout(() => {
        terminalViewRef.current?.fit();
      }, 50);
    };

    const handleChannelMessage = (event: MessageEvent) => {
      const data: unknown = event.data;
      if (typeof data === 'string') {
        terminalViewRef.current?.write(data);
      } else if (data instanceof ArrayBuffer) {
        const decoded = new TextDecoder().decode(data);
        terminalViewRef.current?.write(decoded);
      } else if (data instanceof Blob) {
        data.text().then((text: string) => {
          terminalViewRef.current?.write(text);
        }).catch(() => {
          // Ignore blob read errors
        });
      }
    };

    const handleClose = () => {
      // Use ref to avoid stale status in this closure
      if (statusRef.current === 'live') {
        setStatus('disconnected');
        setSessionEnded(true);
      }
    };

    const handleError = () => {
      setStatus('error');
    };

    dataChannel.addEventListener('open', handleOpen);
    dataChannel.addEventListener('message', handleChannelMessage);
    dataChannel.addEventListener('close', handleClose);
    dataChannel.addEventListener('error', handleError);

    // If the channel is already open (race condition)
    if (dataChannel.readyState === 'open') {
      setStatus('live');
    }

    return () => {
      dataChannel.removeEventListener('open', handleOpen);
      dataChannel.removeEventListener('message', handleChannelMessage);
      dataChannel.removeEventListener('close', handleClose);
      dataChannel.removeEventListener('error', handleError);
    };
  }, [dataChannel]);

  // Terminal input → DataChannel
  const handleTerminalInput = useCallback((data: string) => {
    sendInput(data);
  }, [sendInput]);

  // Terminal resize → DataChannel (uses sendInput for abstraction)
  const handleTerminalResize = useCallback((cols: number, rows: number) => {
    sendInput(JSON.stringify({ type: 'resize', cols, rows }));
  }, [sendInput]);

  // Disconnect handler
  const handleDisconnect = useCallback(() => {
    cleanupWebRTC();
    navigate('/');
  }, [cleanupWebRTC, navigate]);

  return (
    <main className="terminal-page">
      <StatusBar status={status} code={code || ''} onDisconnect={handleDisconnect} />
      <div className="terminal-body">
        <TerminalView
          ref={terminalViewRef}
          onInput={handleTerminalInput}
          onResize={handleTerminalResize}
        />

        {(sessionEnded || status === 'error') && (
          <div className="session-notice" role="status">
            <div>
              <span className="hatch" aria-hidden="true" />
              {sessionEnded ? (
                <>
                  <h1>Session <em>ended.</em></h1>
                  <p>Your host closed the connection. You’re now disconnected.</p>
                  <button className="button" onClick={() => navigate('/')}>
                    <ArrowLeft size={17} /> Back to home
                  </button>
                </>
              ) : (
                <>
                  <h1>Unable to <em>connect.</em></h1>
                  <p>{connectionError || 'The terminal connection failed. Please try again.'}</p>
                  <button className="button" onClick={() => navigate('/term')}>
                    Try another code <ArrowRight size={17} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default TerminalPage;
