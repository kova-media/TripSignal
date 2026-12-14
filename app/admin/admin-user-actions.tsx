'use client';

import { useState } from 'react';

type Action = 'grant_pro' | 'demote_to_free' | 'grant_search_credits';

export default function AdminUserActions({ userId, plan, subscriptionStatus, alertCount, searchCredits = 0 }: { userId: string; plan: string; subscriptionStatus: string; alertCount: number; searchCredits?: number }) {
  const [busy, setBusy] = useState<Action | null>(null);
  const [message, setMessage] = useState('');
  const [amount, setAmount] = useState('5');

  const isPro = plan !== 'free';
  const canGrant = !isPro;
  const canDemote = isPro && !['active', 'trialing'].includes(subscriptionStatus);

  async function run(action: Action) {
    if (busy) return;
    const grantAmount = Number(amount);
    if (action === 'grant_search_credits' && (!Number.isInteger(grantAmount) || grantAmount < 1 || grantAmount > 1000)) {
      setMessage('Grant between 1 and 1000 searches.');
      return;
    }
    const confirmation = action === 'grant_pro'
      ? 'Grant this account Pro access for free? This does not create a Stripe subscription.'
      : action === 'grant_search_credits'
        ? `Grant this account ${grantAmount} free search${grantAmount === 1 ? '' : 'es'}? Each lets them create one extra fare watch beyond the free monthly one, with no expiry.`
        : alertCount > 1
          ? 'Demote this account to Free and pause all but one active alert?'
          : 'Demote this account to Free?';
    if (!window.confirm(confirmation)) return;
    setBusy(action);
    setMessage('');
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(action === 'grant_search_credits' ? { action, amount: grantAmount } : { action }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Action failed.');
      if (action === 'grant_pro') {
        setMessage(data.emailSent === false ? 'Pro granted, but the email could not be sent.' : 'Pro granted for free. Lifetime access email sent.');
      } else if (action === 'grant_search_credits') {
        setMessage(data.emailSent === false
          ? `Granted ${data.amount} searches. Balance ${data.searchCredits}. Email could not be sent.`
          : `Granted ${data.amount} searches. Balance ${data.searchCredits}. Email sent.`);
      } else {
        setMessage(`Demoted to Free. ${data.pausedAlerts ?? 0} extra alert${data.pausedAlerts === 1 ? '' : 's'} paused.`);
      }
      setTimeout(() => window.location.reload(), 1800);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Action failed.');
      setBusy(null);
    }
  }

  const buttonStyle = { border: 0, background: 'none', padding: 0, color: 'var(--muted)', font: 'inherit', fontSize: 12, fontWeight: 700, cursor: busy ? 'default' : 'pointer' } as const;

  return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <small style={{ color: 'var(--muted)' }}>{searchCredits} granted search{searchCredits === 1 ? '' : 'es'}</small>
      <input type="number" min={1} max={1000} step={1} value={amount} onChange={(event) => setAmount(event.target.value)} aria-label="Number of free searches to grant" disabled={Boolean(busy)} style={{ width: 64, padding: '4px 6px', font: 'inherit', fontSize: 12 }} />
      <button type="button" onClick={() => run('grant_search_credits')} disabled={Boolean(busy)} style={buttonStyle}>{busy === 'grant_search_credits' ? 'Granting…' : 'Grant searches'}</button>
    </span>
    {canGrant && <button type="button" onClick={() => run('grant_pro')} disabled={Boolean(busy)} style={buttonStyle}>{busy === 'grant_pro' ? 'Granting…' : 'Grant Pro for Free'}</button>}
    {canDemote && <button type="button" onClick={() => run('demote_to_free')} disabled={Boolean(busy)} style={buttonStyle}>{busy === 'demote_to_free' ? 'Demoting…' : 'Demote to Free'}</button>}
    {message && <small style={{ width: '100%', textAlign: 'right', color: 'var(--muted)' }}>{message}</small>}
  </div>;
}
