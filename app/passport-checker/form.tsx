'use client';

import { useMemo, useState } from 'react';
import { PASSPORT_COUNTRIES, type PassportCountry } from '@/lib/passport-rules';

// Client-side only: the rules data ships with the page and the dates
// never leave the browser. No fare search, no server call.

function parseDate(value: string): Date | null {
  if (!value) return null;
  const [year, month, day] = value.split('-').map(Number);
  if (![year, month, day].every(Number.isFinite)) return null;
  return new Date(Date.UTC(year!, month! - 1, day!));
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date.getTime());
  result.setUTCMonth(result.getUTCMonth() + months);
  return result;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

type Result = {
  // Null when the rule cannot be reduced to a date comparison (India).
  ok: boolean | null;
  headline: string;
  detail: string;
};

function checkValidity(
  country: PassportCountry,
  expiry: Date,
  departure: Date,
  returnDate: Date | null,
): Result {
  const rule = country.validity;
  let required: Date;
  let basis: string;
  if (rule.kind === 'months-beyond-arrival') {
    required = addMonths(departure, rule.months);
    basis = `${rule.months} months beyond your arrival on ${formatDate(departure)}`;
  } else if (rule.kind === 'months-beyond-departure') {
    const base = returnDate ?? departure;
    required = addMonths(base, rule.months);
    basis = `${rule.months} months beyond your departure from ${country.name} on ${formatDate(base)}`;
  } else if (rule.kind === 'days-beyond-departure') {
    const base = returnDate ?? departure;
    required = new Date(base.getTime() + rule.days * 86400000);
    basis = `valid for ${rule.days} days after your planned exit on ${formatDate(base)}`;
  } else if (rule.kind === 'special') {
    return {
      ok: null,
      headline: `${country.name}'s rule needs a manual check.`,
      detail:
        `${country.validityNote} Your passport expires ${formatDate(expiry)} — count six ` +
        `months from the date you will apply for the visa, not from your flight.`,
    };
  } else if (rule.kind === 'valid-for-stay') {
    required = returnDate ?? departure;
    basis = `valid for your whole stay, through ${formatDate(required)}`;
  } else {
    required = departure;
    basis = `valid when you enter on ${formatDate(departure)}`;
  }

  const marginDays = Math.round((expiry.getTime() - required.getTime()) / 86400000);
  if (marginDays >= 0) {
    return {
      ok: true,
      headline: `Your passport clears ${country.name}'s validity rule.`,
      detail:
        `${country.name} requires a passport ${basis}, so it must be valid through ` +
        `${formatDate(required)}. Yours expires ${formatDate(expiry)}, ` +
        `${marginDays === 0 ? 'exactly on the line — cutting it very close' : `${marginDays} day${marginDays === 1 ? '' : 's'} past the requirement`}.`,
    };
  }
  return {
    ok: false,
    headline: `Your passport does not clear ${country.name}'s validity rule.`,
    detail:
      `${country.name} requires a passport ${basis}, so it must be valid through ` +
      `${formatDate(required)}. Yours expires ${formatDate(expiry)}, ` +
      `${Math.abs(marginDays)} day${Math.abs(marginDays) === 1 ? '' : 's'} short. ` +
      `Renew before this trip — airlines check this at boarding and can deny you the flight.`,
  };
}

export default function PassportCheckerForm() {
  const [countryCode, setCountryCode] = useState('');
  const [expiry, setExpiry] = useState('');
  const [departure, setDeparture] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const country = useMemo(
    () => PASSPORT_COUNTRIES.find((c) => c.code === countryCode) ?? null,
    [countryCode],
  );
  const expiryDate = parseDate(expiry);
  const departureDate = parseDate(departure);
  const returnParsed = parseDate(returnDate);

  const dateError =
    returnParsed && departureDate && returnParsed.getTime() < departureDate.getTime()
      ? 'Your return date is before your departure date.'
      : null;

  const result =
    country && expiryDate && departureDate && !dateError
      ? checkValidity(country, expiryDate, departureDate, returnParsed)
      : null;

  return (
    <div>
      <div className="dates-form">
        <label>
          <span>Destination country</span>
          <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)}>
            <option value="">Choose a country</option>
            {PASSPORT_COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Passport expiry date</span>
          <input type="date" value={expiry} onChange={(event) => setExpiry(event.target.value)} />
        </label>
        <label>
          <span>Departure date</span>
          <input
            type="date"
            value={departure}
            onChange={(event) => setDeparture(event.target.value)}
          />
        </label>
        <label>
          <span>Return date (optional)</span>
          <input
            type="date"
            value={returnDate}
            onChange={(event) => setReturnDate(event.target.value)}
          />
        </label>
      </div>

      {dateError ? <p className="dates-error">{dateError}</p> : null}

      {country ? (
        <div className="dates-results">
          {result ? (
            <div className={`passport-result ${result.ok === null ? '' : result.ok ? 'passport-ok' : 'passport-fail'}`}>
              <strong>{result.headline}</strong>
              <p>{result.detail}</p>
            </div>
          ) : (
            <p className="dates-note">
              Add your passport expiry and departure dates to check them against {country.name}
              &rsquo;s rule.
            </p>
          )}

          <div className="dates-list">
            <div className="dates-row">
              <span>
                <strong>Passport validity rule</strong>
                <small>{country.validityNote}</small>
              </span>
            </div>
            <div className="dates-row">
              <span>
                <strong>Visa for US passport holders</strong>
                <small>{country.visa}</small>
              </span>
            </div>
            <div className="dates-row">
              <span>
                <strong>Blank pages</strong>
                <small>
                  {country.blankPages ??
                    'No specific blank-page requirement stated by the State Department, but keep at least one fully blank page for entry and exit stamps.'}
                </small>
              </span>
            </div>
          </div>

          <p className="dates-note" style={{ marginTop: 16 }}>
            Source:{' '}
            <a href={country.source.url} rel="noopener noreferrer" target="_blank">
              {country.source.label}
            </a>
            . Rules checked December 2026. Entry rules change — confirm with the State Department
            and your airline before you travel.
          </p>
        </div>
      ) : (
        <p className="dates-note">
          Pick a destination to see its passport validity rule and visa basics for US passport
          holders, then add your dates to check your own passport against them.
        </p>
      )}
    </div>
  );
}
