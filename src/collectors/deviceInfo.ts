import { DeviceInfo, DeviceType, ConnectionType } from '../types';

function getDeviceType(): DeviceType {
  const ua = navigator.userAgent.toLowerCase();
  const width = window.screen.width;

  if (/tablet|ipad|playbook|silk/.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/.test(ua)) return 'mobile';
  if (width <= 768) return 'mobile';
  if (width <= 1024) return 'tablet';
  return 'desktop';
}

function getConnectionType(): ConnectionType {
  const nav = navigator as any;
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;

  if (!conn) return 'unknown';

  const effectiveType = conn.effectiveType as string;
  switch (effectiveType) {
    case '4g':      return '4g';
    case '3g':      return '3g';
    case '2g':      return '2g';
    case 'slow-2g': return 'slow-2g';
    default:
      if (conn.type === 'wifi' || conn.type === 'ethernet') return 'wifi';
      return 'unknown';
  }
}

export function collectDeviceInfo(): DeviceInfo {
  return {
    deviceType: getDeviceType(),
    connectionType: getConnectionType(),
    userAgent: navigator.userAgent,
    screenWidth: window.screen.width,
    screenHeight: window.screen.height,
    devicePixelRatio: window.devicePixelRatio || 1,
  };
}