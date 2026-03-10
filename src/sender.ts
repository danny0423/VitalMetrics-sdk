import { BeaconData } from './types';

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendWithFetch(
  url: string,
  data: BeaconData,
  retries = 0
): Promise<void> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      keepalive: true,
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    if (retries < MAX_RETRIES) {
      await sleep(RETRY_DELAY_MS * (retries + 1));
      return sendWithFetch(url, data, retries + 1);
    }
    console.warn('[VitalMetrics] Failed to send metrics:', err);
  }
}

export function sendMetrics(endpoint: string, data: BeaconData): void {
  const url = `${endpoint}/api/metrics`;
  const body = JSON.stringify(data);

  if (navigator.sendBeacon) {
    const blob = new Blob([body], { type: 'application/json' });
    const success = navigator.sendBeacon(url, blob);

    if (!success) {
      sendWithFetch(url, data);
    }
    return;
  }

  sendWithFetch(url, data);
}