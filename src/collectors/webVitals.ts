import { onLCP, onINP, onCLS, onFCP, onTTFB, Metric } from 'web-vitals';
import { MetricPayload, MetricRating } from '../types';

type MetricCallback = (metric: MetricPayload) => void;

function getRating(name: string, value: number): MetricRating {
  switch (name) {
    case 'LCP':
      if (value <= 2500) return 'good';
      if (value <= 4000) return 'needs-improvement';
      return 'poor';
    case 'INP':
      if (value <= 200) return 'good';
      if (value <= 500) return 'needs-improvement';
      return 'poor';
    case 'CLS':
      if (value <= 0.1) return 'good';
      if (value <= 0.25) return 'needs-improvement';
      return 'poor';
    case 'FCP':
      if (value <= 1800) return 'good';
      if (value <= 3000) return 'needs-improvement';
      return 'poor';
    case 'TTFB':
      if (value <= 800) return 'good';
      if (value <= 1800) return 'needs-improvement';
      return 'poor';
    default:
      return 'good';
  }
}

function toPayload(metric: Metric): MetricPayload {
  return {
    name: metric.name as MetricPayload['name'],
    value: metric.value,
    rating: getRating(metric.name, metric.value),
    delta: metric.delta,
    navigationType: metric.navigationType,
  };
}

export function collectWebVitals(onMetric: MetricCallback): void {
  onLCP((m) => onMetric(toPayload(m)));
  onINP((m) => onMetric(toPayload(m)));
  onCLS((m) => onMetric(toPayload(m)));
  onFCP((m) => onMetric(toPayload(m)));
  onTTFB((m) => onMetric(toPayload(m)));
}