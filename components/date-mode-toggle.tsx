'use client';

import styles from './date-mode-toggle.module.css';

export type DateMode = 'flexible' | 'specific';
export type WatchTripType = 'round-trip' | 'one-way';

export const FLEXIBLE_WINDOWS = ['Next 3 months', 'Next 6 months', 'Next 9 months'];

/** UTC today, matching what the alerts API validates against. */
export function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime());
}

/** Plain validation message, or '' when the specific dates are good. */
export function specificDatesError(departure: string, returnDate: string, tripType: WatchTripType) {
  if (!validDate(departure)) return 'Pick a departure date.';
  if (departure < todayUtc()) return 'The departure date is in the past. Pick a future date.';
  if (tripType === 'one-way') return '';
  if (!validDate(returnDate)) return 'Pick a return date.';
  if (returnDate <= departure) return 'The return date has to be after the departure date.';
  return '';
}

/**
 * Flexible vs Specific dates, as a segmented slider at the travel window
 * (Damian, Dec 17, 2026 — specific dates were buried in More options).
 * Flexible shows the window dropdown; Specific swaps in departure and
 * return pickers right here. The criteria shape doesn't change:
 * dateRange 'Custom dates' with dateStart = departure and
 * dateEnd = return (the same day for one-way).
 */
export default function DateModeToggle({
  mode,
  onModeChange,
  dateRange,
  onDateRangeChange,
  departure,
  onDepartureChange,
  returnDate,
  onReturnDateChange,
  tripType,
  idPrefix,
}: {
  mode: DateMode;
  onModeChange: (mode: DateMode) => void;
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  departure: string;
  onDepartureChange: (value: string) => void;
  returnDate: string;
  onReturnDateChange: (value: string) => void;
  tripType: WatchTripType;
  idPrefix: string;
}) {
  const today = todayUtc();
  return (
    <div className={styles.root}>
      <div className={styles.toggle} role="group" aria-label="Dates" data-mode={mode}>
        <span className={styles.thumb} aria-hidden="true" />
        <button
          type="button"
          className={mode === 'flexible' ? styles.active : ''}
          aria-pressed={mode === 'flexible'}
          onClick={() => onModeChange('flexible')}
        >
          Flexible
        </button>
        <button
          type="button"
          className={mode === 'specific' ? styles.active : ''}
          aria-pressed={mode === 'specific'}
          onClick={() => onModeChange('specific')}
        >
          Specific dates
        </button>
      </div>
      {mode === 'flexible' ? (
        <select
          id={`${idPrefix}-window`}
          className={styles.window}
          aria-label="Travel window"
          value={FLEXIBLE_WINDOWS.includes(dateRange) ? dateRange : 'Next 9 months'}
          onChange={(event) => onDateRangeChange(event.target.value)}
        >
          {FLEXIBLE_WINDOWS.map((window) => <option key={window}>{window}</option>)}
        </select>
      ) : (
        <div className={tripType === 'one-way' ? styles.datesOneWay : styles.dates}>
          <label className={styles.dateField}>
            <span>Departure</span>
            <input
              id={`${idPrefix}-date`}
              type="date"
              value={departure}
              min={today}
              required
              onChange={(event) => onDepartureChange(event.target.value)}
            />
          </label>
          {tripType === 'round-trip' && (
            <label className={styles.dateField}>
              <span>Return</span>
              <input
                id={`${idPrefix}-return-date`}
                type="date"
                value={returnDate}
                min={departure || today}
                required
                onChange={(event) => onReturnDateChange(event.target.value)}
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
}
