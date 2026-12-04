'use client';

import { useEffect, useState } from 'react';
import type { DestinationWeather } from '@/lib/weather';

// "Chicago right now: 55°F, overcast" under a destination, on the search
// screens. Fetches /api/weather for the airport code and renders nothing
// while loading or when the forecast is unavailable.
export default function DestinationWeather({ code }: { code: string }) {
  const [weather, setWeather] = useState<DestinationWeather | null>(null);

  useEffect(() => {
    const trimmed = code.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(trimmed)) {
      setWeather(null);
      return;
    }
    let cancelled = false;
    fetch(`/api/weather?code=${trimmed}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.tempF === 'number') setWeather(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [code]);

  if (!weather) return null;
  return <small className="destination-weather">{weather.city} right now: {weather.tempF}°F, {weather.label}</small>;
}
