import { SDKConfig, BeaconData } from './types';
import { collectWebVitals } from './collectors/webVitals';
import { collectDeviceInfo } from './collectors/deviceInfo';
import { MetricQueue } from './queue';
import { sendMetrics } from './sender';

let initialized = false;

function log(debug: boolean, ...args: any[]): void {
  if (debug) console.log('[VitalMetrics]', ...args);
}

export function init(config: SDKConfig): void {
  if (initialized) {
    console.warn('[VitalMetrics] SDK already initialized');
    return;
  }

  if (!config.siteId) {
    console.error('[VitalMetrics] siteId is required');
    return;
  }

  if (!config.apiEndpoint) {
    console.error('[VitalMetrics] apiEndpoint is required');
    return;
  }

  const sampleRate = config.sampleRate ?? 1;
  if (Math.random() > sampleRate) {
    log(config.debug ?? false, 'Skipped due to sample rate');
    return;
  }

  initialized = true;
  const debug = config.debug ?? false;
  const deviceInfo = collectDeviceInfo();

  log(debug, 'Initialized', { siteId: config.siteId, device: deviceInfo });

  const queue = new MetricQueue((metrics) => {
    const payload: BeaconData = {
      siteId: config.siteId,
      url: window.location.href,
      timestamp: Date.now(),
      metrics,
      device: deviceInfo,
    };

    log(debug, 'Sending metrics', payload);
    sendMetrics(config.apiEndpoint, payload);
  });

  collectWebVitals((metric) => {
    log(debug, 'Metric collected', metric);
    queue.add(metric);
  });
}

if (typeof window !== 'undefined') {
  (window as any).VitalMetrics = { init };
}