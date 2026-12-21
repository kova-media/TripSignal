'use client';

import { useState } from 'react';

export default function AdminTestDigestButton() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  async function send() {
    setSending(true);
    setError('');
    setResult('');
    try {
      const response = await fetch('/api/admin/test-digest', { method: 'POST' });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Could not send the test digest.');
      setResult(`Sent to ${data.to}: “${data.subject}” (${data.deals} deals, ${data.windowDays}-day window)`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send the test digest.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <button type="button" className="button button-secondary" onClick={send} disabled={sending}>
        {sending ? 'Sending…' : result ? 'Test digest sent — send another' : 'Send test deals email to me'}
      </button>
      {result ? <p style={{ margin: '10px 0 0', color: 'var(--muted)', fontSize: 12, maxWidth: 360 }}>{result}</p> : null}
      {error ? <p style={{ margin: '10px 0 0', color: '#b05b5b', fontSize: 12, maxWidth: 360 }}>{error}</p> : null}
    </div>
  );
}
