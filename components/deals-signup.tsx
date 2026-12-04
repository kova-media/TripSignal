'use client';

import { useState } from 'react';

// Weekly deals email signup. No account needed — just an email address.
export default function DealsSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setMessage('');
    try {
      const response = await fetch('/api/deals/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not sign you up.');
      setStatus('done');
      setMessage(data.already ? "You're already on the list." : "You're on the list — see you Monday.");
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Could not sign you up.');
    }
  }

  if (status === 'done') {
    return <p className="deals-signup-done" role="status">{message}</p>;
  }

  return (
    <form className="deals-signup" onSubmit={submit}>
      <label htmlFor="deals-signup-email">Get the week&rsquo;s best fare drops by email, every Monday.</label>
      <div className="deals-signup-row">
        <input
          id="deals-signup-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
        <button className="button button-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Joining…' : 'Sign up'}
        </button>
      </div>
      {status === 'error' && <p className="deals-signup-error" role="alert">{message}</p>}
      <small>No account needed. Unsubscribe anytime with one click.</small>
    </form>
  );
}
