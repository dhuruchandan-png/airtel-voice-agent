import { createElement, useEffect } from 'react';
import config from './config.json';

// Snippet from https://www.bolna.ai/docs/developer-resources/sdks/web-widget
const WIDGET = 'https://cdn.jsdelivr.net/gh/bolna-ai/web-call@v3.2.0/dist/bolna-widget.min.js';

export default function Call() {
  const web = Boolean(config.agentId && config.publicKey);
  useEffect(() => {
    if (!web || document.querySelector(`script[src="${WIDGET}"]`)) return;
    const script = document.createElement('script');
    script.src = WIDGET;
    script.async = true;
    document.body.appendChild(script);
  }, [web]);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      {web
        ? createElement('bolna-widget', { 'agent-id': config.agentId, 'public-key': config.publicKey, variant: 'card', color: '#b3101f', heading: 'Call the agent', subheading: 'Web call, uses your microphone' })
        : <p className="rounded-lg border border-white/60 px-4 py-3">Web call: not set yet</p>}
      {config.phone
        ? <a className="rounded-lg bg-white px-4 py-3 font-semibold text-[#b3101f]" href={`tel:${config.phone}`}>Phone {config.phone}</a>
        : <p className="rounded-lg border border-white/60 px-4 py-3">Test phone number: not set yet</p>}
    </div>
  );
}
