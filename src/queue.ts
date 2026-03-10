import { MetricPayload } from './types';

const FLUSH_INTERVAL_MS = 3000;
const MAX_QUEUE_SIZE = 10;

export class MetricQueue {
  private queue: MetricPayload[] = [];
  private timer: ReturnType<typeof setTimeout> | null = null;
  private onFlush: (metrics: MetricPayload[]) => void;

  constructor(onFlush: (metrics: MetricPayload[]) => void) {
    this.onFlush = onFlush;
    this.setupBeforeUnload();
  }

  add(metric: MetricPayload): void {
    this.queue.push(metric);

    if (this.queue.length >= MAX_QUEUE_SIZE) {
      this.flush();
      return;
    }

    this.resetTimer();
  }

  private resetTimer(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), FLUSH_INTERVAL_MS);
  }

  flush(): void {
    if (this.queue.length === 0) return;

    const metrics = [...this.queue];
    this.queue = [];

    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    this.onFlush(metrics);
  }

  private setupBeforeUnload(): void {
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.flush();
      }
    });

    window.addEventListener('pagehide', () => {
      this.flush();
    });
  }
}