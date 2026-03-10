var VitalMetrics = (function (exports) {
    'use strict';

    var r,a=-1,o=function(e){addEventListener("pageshow",(function(n){n.persisted&&(a=n.timeStamp,e(n));}),true);},c=function(){return window.performance&&performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]},u=function(){var e=c();return e&&e.activationStart||0},f=function(e,n){var t=c(),i="navigate";a>=0?i="back-forward-cache":t&&(document.prerendering||u()>0?i="prerender":document.wasDiscarded?i="restore":t.type&&(i=t.type.replace(/_/g,"-")));return {name:e,value:void 0===n?-1:n,rating:"good",delta:0,entries:[],id:"v3-".concat(Date.now(),"-").concat(Math.floor(8999999999999*Math.random())+1e12),navigationType:i}},s=function(e,n,t){try{if(PerformanceObserver.supportedEntryTypes.includes(e)){var i=new PerformanceObserver((function(e){Promise.resolve().then((function(){n(e.getEntries());}));}));return i.observe(Object.assign({type:e,buffered:!0},t||{})),i}}catch(e){}},d=function(e,n,t,i){var r,a;return function(o){n.value>=0&&(o||i)&&((a=n.value-(r||0))||void 0===r)&&(r=n.value,n.delta=a,n.rating=function(e,n){return e>n[1]?"poor":e>n[0]?"needs-improvement":"good"}(n.value,t),e(n));}},l=function(e){requestAnimationFrame((function(){return requestAnimationFrame((function(){return e()}))}));},p=function(e){var n=function(n){"pagehide"!==n.type&&"hidden"!==document.visibilityState||e(n);};addEventListener("visibilitychange",n,true),addEventListener("pagehide",n,true);},v=function(e){var n=false;return function(t){n||(e(t),n=true);}},m=-1,h=function(){return "hidden"!==document.visibilityState||document.prerendering?1/0:0},g=function(e){"hidden"===document.visibilityState&&m>-1&&(m="visibilitychange"===e.type?e.timeStamp:0,T());},y=function(){addEventListener("visibilitychange",g,true),addEventListener("prerenderingchange",g,true);},T=function(){removeEventListener("visibilitychange",g,true),removeEventListener("prerenderingchange",g,true);},E=function(){return m<0&&(m=h(),y(),o((function(){setTimeout((function(){m=h(),y();}),0);}))),{get firstHiddenTime(){return m}}},C=function(e){document.prerendering?addEventListener("prerenderingchange",(function(){return e()}),true):e();},L=[1800,3e3],w=function(e,n){n=n||{},C((function(){var t,i=E(),r=f("FCP"),a=s("paint",(function(e){e.forEach((function(e){"first-contentful-paint"===e.name&&(a.disconnect(),e.startTime<i.firstHiddenTime&&(r.value=Math.max(e.startTime-u(),0),r.entries.push(e),t(true)));}));}));a&&(t=d(e,r,L,n.reportAllChanges),o((function(i){r=f("FCP"),t=d(e,r,L,n.reportAllChanges),l((function(){r.value=performance.now()-i.timeStamp,t(true);}));})));}));},b=[.1,.25],S=function(e,n){n=n||{},w(v((function(){var t,i=f("CLS",0),r=0,a=[],c=function(e){e.forEach((function(e){if(!e.hadRecentInput){var n=a[0],t=a[a.length-1];r&&e.startTime-t.startTime<1e3&&e.startTime-n.startTime<5e3?(r+=e.value,a.push(e)):(r=e.value,a=[e]);}})),r>i.value&&(i.value=r,i.entries=a,t());},u=s("layout-shift",c);u&&(t=d(e,i,b,n.reportAllChanges),p((function(){c(u.takeRecords()),t(true);})),o((function(){r=0,i=f("CLS",0),t=d(e,i,b,n.reportAllChanges),l((function(){return t()}));})),setTimeout(t,0));})));},B=0,R=1/0,H=0,N=function(e){e.forEach((function(e){e.interactionId&&(R=Math.min(R,e.interactionId),H=Math.max(H,e.interactionId),B=H?(H-R)/7+1:0);}));},O=function(){return r?B:performance.interactionCount||0},q=function(){"interactionCount"in performance||r||(r=s("event",N,{type:"event",buffered:true,durationThreshold:0}));},j=[200,500],_=0,z=function(){return O()-_},G=[],J={},K=function(e){var n=G[G.length-1],t=J[e.interactionId];if(t||G.length<10||e.duration>n.latency){if(t)t.entries.push(e),t.latency=Math.max(t.latency,e.duration);else {var i={id:e.interactionId,latency:e.duration,entries:[e]};J[i.id]=i,G.push(i);}G.sort((function(e,n){return n.latency-e.latency})),G.splice(10).forEach((function(e){delete J[e.id];}));}},Q=function(e,n){n=n||{},C((function(){var t;q();var i,r=f("INP"),a=function(e){e.forEach((function(e){(e.interactionId&&K(e),"first-input"===e.entryType)&&(!G.some((function(n){return n.entries.some((function(n){return e.duration===n.duration&&e.startTime===n.startTime}))}))&&K(e));}));var n,t=(n=Math.min(G.length-1,Math.floor(z()/50)),G[n]);t&&t.latency!==r.value&&(r.value=t.latency,r.entries=t.entries,i());},c=s("event",a,{durationThreshold:null!==(t=n.durationThreshold)&&void 0!==t?t:40});i=d(e,r,j,n.reportAllChanges),c&&("PerformanceEventTiming"in window&&"interactionId"in PerformanceEventTiming.prototype&&c.observe({type:"first-input",buffered:true}),p((function(){a(c.takeRecords()),r.value<0&&z()>0&&(r.value=0,r.entries=[]),i(true);})),o((function(){G=[],_=O(),r=f("INP"),i=d(e,r,j,n.reportAllChanges);})));}));},U=[2500,4e3],V={},W=function(e,n){n=n||{},C((function(){var t,i=E(),r=f("LCP"),a=function(e){var n=e[e.length-1];n&&n.startTime<i.firstHiddenTime&&(r.value=Math.max(n.startTime-u(),0),r.entries=[n],t());},c=s("largest-contentful-paint",a);if(c){t=d(e,r,U,n.reportAllChanges);var m=v((function(){V[r.id]||(a(c.takeRecords()),c.disconnect(),V[r.id]=true,t(true));}));["keydown","click"].forEach((function(e){addEventListener(e,(function(){return setTimeout(m,0)}),true);})),p(m),o((function(i){r=f("LCP"),t=d(e,r,U,n.reportAllChanges),l((function(){r.value=performance.now()-i.timeStamp,V[r.id]=true,t(true);}));}));}}));},X=[800,1800],Y=function e(n){document.prerendering?C((function(){return e(n)})):"complete"!==document.readyState?addEventListener("load",(function(){return e(n)}),true):setTimeout(n,0);},Z=function(e,n){n=n||{};var t=f("TTFB"),i=d(e,t,X,n.reportAllChanges);Y((function(){var r=c();if(r){var a=r.responseStart;if(a<=0||a>performance.now())return;t.value=Math.max(a-u(),0),t.entries=[r],i(true),o((function(){t=f("TTFB",0),(i=d(e,t,X,n.reportAllChanges))(true);}));}}));};

    function getRating(name, value) {
        switch (name) {
            case 'LCP':
                if (value <= 2500)
                    return 'good';
                if (value <= 4000)
                    return 'needs-improvement';
                return 'poor';
            case 'INP':
                if (value <= 200)
                    return 'good';
                if (value <= 500)
                    return 'needs-improvement';
                return 'poor';
            case 'CLS':
                if (value <= 0.1)
                    return 'good';
                if (value <= 0.25)
                    return 'needs-improvement';
                return 'poor';
            case 'FCP':
                if (value <= 1800)
                    return 'good';
                if (value <= 3000)
                    return 'needs-improvement';
                return 'poor';
            case 'TTFB':
                if (value <= 800)
                    return 'good';
                if (value <= 1800)
                    return 'needs-improvement';
                return 'poor';
            default:
                return 'good';
        }
    }
    function toPayload(metric) {
        return {
            name: metric.name,
            value: metric.value,
            rating: getRating(metric.name, metric.value),
            delta: metric.delta,
            navigationType: metric.navigationType,
        };
    }
    function collectWebVitals(onMetric) {
        W((m) => onMetric(toPayload(m)));
        Q((m) => onMetric(toPayload(m)));
        S((m) => onMetric(toPayload(m)));
        w((m) => onMetric(toPayload(m)));
        Z((m) => onMetric(toPayload(m)));
    }

    function getDeviceType() {
        const ua = navigator.userAgent.toLowerCase();
        const width = window.screen.width;
        if (/tablet|ipad|playbook|silk/.test(ua))
            return 'tablet';
        if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/.test(ua))
            return 'mobile';
        if (width <= 768)
            return 'mobile';
        if (width <= 1024)
            return 'tablet';
        return 'desktop';
    }
    function getConnectionType() {
        const nav = navigator;
        const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
        if (!conn)
            return 'unknown';
        const effectiveType = conn.effectiveType;
        switch (effectiveType) {
            case '4g': return '4g';
            case '3g': return '3g';
            case '2g': return '2g';
            case 'slow-2g': return 'slow-2g';
            default:
                if (conn.type === 'wifi' || conn.type === 'ethernet')
                    return 'wifi';
                return 'unknown';
        }
    }
    function collectDeviceInfo() {
        return {
            deviceType: getDeviceType(),
            connectionType: getConnectionType(),
            userAgent: navigator.userAgent,
            screenWidth: window.screen.width,
            screenHeight: window.screen.height,
            devicePixelRatio: window.devicePixelRatio || 1,
        };
    }

    const FLUSH_INTERVAL_MS = 3000;
    const MAX_QUEUE_SIZE = 10;
    class MetricQueue {
        constructor(onFlush) {
            this.queue = [];
            this.timer = null;
            this.onFlush = onFlush;
            this.setupBeforeUnload();
        }
        add(metric) {
            this.queue.push(metric);
            if (this.queue.length >= MAX_QUEUE_SIZE) {
                this.flush();
                return;
            }
            this.resetTimer();
        }
        resetTimer() {
            if (this.timer)
                clearTimeout(this.timer);
            this.timer = setTimeout(() => this.flush(), FLUSH_INTERVAL_MS);
        }
        flush() {
            if (this.queue.length === 0)
                return;
            const metrics = [...this.queue];
            this.queue = [];
            if (this.timer) {
                clearTimeout(this.timer);
                this.timer = null;
            }
            this.onFlush(metrics);
        }
        setupBeforeUnload() {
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

    const MAX_RETRIES = 3;
    const RETRY_DELAY_MS = 1000;
    async function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    async function sendWithFetch(url, data, retries = 0) {
        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                keepalive: true,
            });
            if (!res.ok)
                throw new Error(`HTTP ${res.status}`);
        }
        catch (err) {
            if (retries < MAX_RETRIES) {
                await sleep(RETRY_DELAY_MS * (retries + 1));
                return sendWithFetch(url, data, retries + 1);
            }
            console.warn('[VitalMetrics] Failed to send metrics:', err);
        }
    }
    function sendMetrics(endpoint, data) {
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

    let initialized = false;
    function log(debug, ...args) {
        if (debug)
            console.log('[VitalMetrics]', ...args);
    }
    function init(config) {
        var _a, _b, _c;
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
        const sampleRate = (_a = config.sampleRate) !== null && _a !== void 0 ? _a : 1;
        if (Math.random() > sampleRate) {
            log((_b = config.debug) !== null && _b !== void 0 ? _b : false, 'Skipped due to sample rate');
            return;
        }
        initialized = true;
        const debug = (_c = config.debug) !== null && _c !== void 0 ? _c : false;
        const deviceInfo = collectDeviceInfo();
        log(debug, 'Initialized', { siteId: config.siteId, device: deviceInfo });
        const queue = new MetricQueue((metrics) => {
            const payload = {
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
        window.VitalMetrics = { init };
    }

    exports.init = init;

    return exports;

})({});
//# sourceMappingURL=sdk.js.map
