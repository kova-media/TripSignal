'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Sponsor, SponsorInquiry } from '@/lib/sponsors';
import { sponsorCapacity, sponsorTierLabel } from '@/lib/sponsor-capacity';
import AirportInput from '@/components/airport-input';

const inputStyle: React.CSSProperties = {
  font: 'inherit', padding: '9px 11px', borderRadius: 8,
  border: '1px solid rgba(140,150,170,.45)', background: 'transparent', color: 'inherit', width: '100%',
};
const labelStyle: React.CSSProperties = { display: 'grid', gap: 5, fontSize: 13, fontWeight: 600 };
const formStyle: React.CSSProperties = {
  display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 12,
  border: '1px solid rgba(140,150,170,.3)', borderRadius: 14, padding: 18, margin: '14px 0',
};

function SponsorForm({ sponsor, onDone }: { sponsor?: Sponsor; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const data = new FormData(event.currentTarget);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch('/api/admin/sponsors', {
        method: sponsor ? 'PATCH' : 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(sponsor ? { ...payload, id: sponsor.id } : payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Save failed.');
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
      setBusy(false);
    }
  }

  const dateValue = (value: string | null | undefined) => (value ? value.slice(0, 10) : '');

  return (
    <form style={formStyle} onSubmit={submit}>
      <label style={labelStyle}>Airport
        <AirportInput name="airportCode" value={sponsor?.airport_code ?? ''} placeholder="Kansas City or MCI" required ariaLabel="Airport" />
      </label>
      <label style={labelStyle}>Business name
        <input style={inputStyle} name="businessName" required maxLength={120} defaultValue={sponsor?.business_name ?? ''} />
      </label>
      <label style={labelStyle}>Category
        <select style={inputStyle} name="category" defaultValue={sponsor?.category ?? 'restaurant'}>
          <option value="restaurant">Restaurant</option>
          <option value="lounge">Lounge</option>
          <option value="bar">Bar</option>
          <option value="shop">Shop</option>
          <option value="service">Service</option>
        </select>
      </label>
      <label style={labelStyle}>Status
        <select style={inputStyle} name="status" defaultValue={sponsor?.status ?? 'pending'}>
          <option value="pending">Pending</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
        </select>
      </label>
      <label style={labelStyle}>Tagline
        <input style={inputStyle} name="tagline" maxLength={160} defaultValue={sponsor?.tagline ?? ''} />
      </label>
      <label style={labelStyle}>Terminal / location
        <input style={inputStyle} name="terminal" maxLength={120} defaultValue={sponsor?.terminal ?? ''} placeholder="Terminal B, near gate 42" />
      </label>
      <label style={labelStyle}>Hours
        <input style={inputStyle} name="hours" maxLength={120} defaultValue={sponsor?.hours ?? ''} placeholder="5 AM – 10 PM daily" />
      </label>
      <label style={labelStyle}>Coupon / offer text
        <input style={inputStyle} name="couponText" maxLength={120} defaultValue={sponsor?.coupon_text ?? ''} placeholder="Show this for 10% off" />
      </label>
      <label style={labelStyle}>Link URL
        <input style={inputStyle} name="linkUrl" maxLength={500} defaultValue={sponsor?.link_url ?? ''} placeholder="https://…" />
      </label>
      <label style={labelStyle}>Image URL
        <input style={inputStyle} name="imageUrl" maxLength={500} defaultValue={sponsor?.image_url ?? ''} placeholder="https://…" />
      </label>
      <label style={labelStyle}>Contact email
        <input style={inputStyle} name="contactEmail" maxLength={254} defaultValue={sponsor?.contact_email ?? ''} />
      </label>
      <label style={labelStyle}>Monthly price ($)
        <input style={inputStyle} name="monthlyPriceDollars" type="number" min="0" step="1"
          defaultValue={sponsor?.monthly_price_cents != null ? sponsor.monthly_price_cents / 100 : 49} />
      </label>
      <label style={labelStyle}>Starts
        <input style={inputStyle} name="startsAt" type="date" defaultValue={dateValue(sponsor?.starts_at)} />
      </label>
      <label style={labelStyle}>Ends
        <input style={inputStyle} name="endsAt" type="date" defaultValue={dateValue(sponsor?.ends_at)} />
      </label>
      <label style={{ ...labelStyle, gridColumn: '1 / -1' }}>Description
        <textarea style={inputStyle} name="description" rows={2} maxLength={600} defaultValue={sponsor?.description ?? ''} />
      </label>
      {error ? <p style={{ color: '#ff7a7a', margin: 0 }}>{error}</p> : null}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button type="submit" disabled={busy} className="button button-primary">
          {busy ? 'Saving…' : sponsor ? 'Save sponsor' : 'Create sponsor'}
        </button>
        {sponsor ? <span style={{ opacity: 0.8 }}>{sponsor.clicks} clicks all time</span> : null}
      </div>
    </form>
  );
}

export default function AdminSponsorsClient({
  sponsors,
  inquiries,
}: {
  sponsors: Sponsor[];
  inquiries: SponsorInquiry[];
}) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const refresh = () => { setEditingId(null); router.refresh(); };

  async function toggleHandled(inquiry: SponsorInquiry) {
    await fetch('/api/admin/sponsors', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'inquiry_handled', id: inquiry.id, handled: !inquiry.handled }),
    });
    router.refresh();
  }

  async function setStatus(sponsor: Sponsor, status: string) {
    await fetch('/api/admin/sponsors', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        id: sponsor.id, airportCode: sponsor.airport_code, businessName: sponsor.business_name,
        category: sponsor.category, status, tagline: sponsor.tagline, description: sponsor.description,
        terminal: sponsor.terminal, hours: sponsor.hours, imageUrl: sponsor.image_url,
        linkUrl: sponsor.link_url, couponText: sponsor.coupon_text, contactEmail: sponsor.contact_email,
        startsAt: sponsor.starts_at, endsAt: sponsor.ends_at,
        monthlyPriceDollars: sponsor.monthly_price_cents != null ? sponsor.monthly_price_cents / 100 : '',
      }),
    });
    router.refresh();
  }

  return (
    <div>
      <h2>Inquiries ({inquiries.filter((i) => !i.handled).length} unhandled)</h2>
      {inquiries.length === 0 ? <p>No sponsor inquiries yet. They land here and in your inbox.</p> : null}
      {inquiries.map((inquiry) => (
        <div key={inquiry.id} style={{ border: '1px solid rgba(140,150,170,.3)', borderRadius: 12, padding: 14, margin: '10px 0', opacity: inquiry.handled ? 0.55 : 1 }}>
          <strong>{inquiry.business_name}</strong> · {inquiry.airport_code} · {inquiry.category} ·{' '}
          <a href={`mailto:${inquiry.contact_email}`}>{inquiry.contact_email}</a>
          {inquiry.contact_name ? ` (${inquiry.contact_name})` : ''} ·{' '}
          {new Date(inquiry.created_at).toLocaleString('en-US', { timeZone: 'America/Chicago' })} CT
          {inquiry.message ? <p style={{ margin: '8px 0' }}>{inquiry.message}</p> : null}
          <button type="button" className="button button-secondary" onClick={() => toggleHandled(inquiry)}>
            {inquiry.handled ? 'Mark unhandled' : 'Mark handled'}
          </button>
        </div>
      ))}

      <h2 style={{ marginTop: 34 }}>Sponsors ({sponsors.length})</h2>
      {sponsors.map((sponsor) => (
        <div key={sponsor.id} style={{ border: '1px solid rgba(140,150,170,.3)', borderRadius: 12, padding: 14, margin: '10px 0' }}>
          <strong>{sponsor.business_name}</strong> · {sponsor.airport_code} · {sponsor.category} ·{' '}
          {sponsor.status} · {sponsor.monthly_price_cents != null ? `$${(sponsor.monthly_price_cents / 100).toFixed(0)}/mo` : 'no price'} ·{' '}
          {sponsors.filter((x) => x.airport_code === sponsor.airport_code && x.status === 'active').length}/{sponsorCapacity(sponsor.airport_code)} spots ({sponsorTierLabel(sponsor.airport_code)}) ·{' '}
          {sponsor.clicks} clicks
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            <button type="button" className="button button-secondary" onClick={() => setEditingId(editingId === sponsor.id ? null : sponsor.id)}>
              {editingId === sponsor.id ? 'Close' : 'Edit'}
            </button>
            {sponsor.status !== 'active' ? (
              <button type="button" className="button button-secondary" onClick={() => setStatus(sponsor, 'active')}>Activate</button>
            ) : (
              <button type="button" className="button button-secondary" onClick={() => setStatus(sponsor, 'paused')}>Pause</button>
            )}
          </div>
          {editingId === sponsor.id ? <SponsorForm sponsor={sponsor} onDone={refresh} /> : null}
        </div>
      ))}

      <p style={{ opacity: 0.8 }}>Capacity by airport size: large hub 12, medium 6, small 3, smallest 2, uncovered 0. Flat $49/mo. Activating past capacity is blocked.</p>
      <h2 style={{ marginTop: 34 }}>New sponsor</h2>
      <SponsorForm onDone={refresh} />
    </div>
  );
}
