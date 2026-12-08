import { useCallback, useEffect, useState } from 'react';

export interface HourlyForecast {
  time: string;
  temp: string;
  code: number;
}

export interface WeatherData {
  temp: number;
  high: number;
  low: number;
  label: string;
  code: number;
  city: string;
  hourly: HourlyForecast[];
}

export function describeWeatherCode(code: number): string {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 57) return 'Drizzle';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'Rain';
  if (code >= 95) return 'Storm';
  return 'Cloudy';
}

/**
 * Shared Open-Meteo + BigDataCloud reverse-geocode weather hook.
 * Auto-fetches if geolocation permission is already granted; otherwise waits for user trigger.
 */
export function useWeather(localityLanguage: 'id' | 'en' = 'id') {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'denied' | 'error'>('idle');

  const fetchForCoords = useCallback(
    async (lat: number, lon: number) => {
      setLoading(true);
      setStatus('idle');
      try {
        const [wxRes, geoRes] = await Promise.all([
          fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2`
          ),
          fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${localityLanguage}`
          ).catch(() => null),
        ]);

        const wx = await wxRes.json();
        let city = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
        if (geoRes && geoRes.ok) {
          const geo = await geoRes.json();
          city = geo.city || geo.locality || geo.principalSubdivision || city;
        }

        const currentTemp = Math.round(wx.current?.temperature_2m ?? 28);
        const currentCode = Number(wx.current?.weather_code ?? 0);
        const high = Math.round(wx.daily?.temperature_2m_max?.[0] ?? currentTemp + 3);
        const low = Math.round(wx.daily?.temperature_2m_min?.[0] ?? currentTemp - 3);

        const times: string[] = wx.hourly?.time || [];
        const temps: number[] = wx.hourly?.temperature_2m || [];
        const codes: number[] = wx.hourly?.weather_code || [];

        const nowMs = Date.now();
        const startIdx = Math.max(
          0,
          times.findIndex((t) => new Date(t).getTime() >= nowMs)
        );

        const hourly: HourlyForecast[] = [3, 6, 9, 12].map((offset) => {
          const idx = Math.min(times.length - 1, startIdx + offset);
          const dt = times[idx] ? new Date(times[idx]) : new Date(nowMs + offset * 3600000);
          return {
            time: dt.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
            temp: `${Math.round(temps[idx] ?? currentTemp)}°`,
            code: Number(codes[idx] ?? currentCode),
          };
        });

        setWeather({
          temp: currentTemp,
          high,
          low,
          label: describeWeatherCode(currentCode),
          code: currentCode,
          city,
          hourly,
        });
      } catch {
        setStatus('error');
      } finally {
        setLoading(false);
      }
    },
    [localityLanguage]
  );

  const requestWeather = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('error');
      return;
    }
    setLoading(true);
    setStatus('idle');
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchForCoords(pos.coords.latitude, pos.coords.longitude),
      () => {
        setLoading(false);
        setStatus('denied');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }, [fetchForCoords]);

  useEffect(() => {
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((res) => {
          if (res.state === 'granted') {
            requestWeather();
          }
        })
        .catch(() => {});
    }
  }, [requestWeather]);

  return { weather, loading, status, requestWeather };
}
