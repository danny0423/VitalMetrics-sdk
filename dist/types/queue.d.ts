import { MetricPayload } from './types';
export declare class MetricQueue {
    private queue;
    private timer;
    private onFlush;
    constructor(onFlush: (metrics: MetricPayload[]) => void);
    add(metric: MetricPayload): void;
    private resetTimer;
    flush(): void;
    private setupBeforeUnload;
}
