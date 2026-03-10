export type MetricName = 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB';
export type MetricRating = 'good' | 'needs-improvement' | 'poor';
export type DeviceType = 'desktop' | 'mobile' | 'tablet';
export type ConnectionType = 'wifi' | '4g' | '3g' | '2g' | 'slow-2g' | 'unknown';
export interface MetricPayload {
    name: MetricName;
    value: number;
    rating: MetricRating;
    delta: number;
    navigationType: string;
}
export interface DeviceInfo {
    deviceType: DeviceType;
    connectionType: ConnectionType;
    userAgent: string;
    screenWidth: number;
    screenHeight: number;
    devicePixelRatio: number;
}
export interface BeaconData {
    siteId: string;
    url: string;
    timestamp: number;
    metrics: MetricPayload[];
    device: DeviceInfo;
}
export interface SDKConfig {
    siteId: string;
    apiEndpoint: string;
    debug?: boolean;
    sampleRate?: number;
}
