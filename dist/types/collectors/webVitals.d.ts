import { MetricPayload } from '../types';
type MetricCallback = (metric: MetricPayload) => void;
export declare function collectWebVitals(onMetric: MetricCallback): void;
export {};
