'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';

export interface ActivityEvent {
  id: string;
  action: 'frame' | 'pledge';
  time: number; // timestamp
}

export type CountryCount = { country: string; count: number; active?: number };

interface LiveTrackingContextType {
  totalVisitors: number | null;
  countries: CountryCount[];
  livePaused: boolean;
  onlineVisitors: number | null;
  totalFrames: number | null;
  pledgedAttendees: number | null;
  hasPledged: boolean;
  latestToast: ActivityEvent | null;
  recordPledge: () => void;
  recordFrameCreated: () => void;
  dismissToast: () => void;
}

const LiveTrackingContext = createContext<LiveTrackingContextType | undefined>(undefined);

export const LiveTrackingProvider = ({ children }: { children: ReactNode }) => {
  const [totals, setTotals] = useState<{totalVisitors: number; countries: CountryCount[]; onlineVisitors: number; totalFrames: number; pledgedAttendees: number} | null>(null);
  const [livePaused, setLivePaused] = useState(false);
  const [hasPledged, setHasPledged] = useState(false);
  const pledgeRef = useRef(false);
  const pendingFrames = useRef(new Set<string>());
  const refresh = useRef(() => {});

  const [latestToast, setLatestToast] = useState<ActivityEvent | null>(null);

  useEffect(() => {
    const prefix = 'iqra_pending_frame:';
    let disposed = false;
    let running = false;
    let again = false;
    let ready = false;
    const post = (route: string, body: unknown) => fetch('/api/live/' + route, {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: {'Content-Type':'application/json'}, body: JSON.stringify(body),
      signal: AbortSignal.timeout(12000),
    });
    try {
      pledgeRef.current = localStorage.getItem('iqra_has_pledged') === 'true';
      setHasPledged(pledgeRef.current);
    } catch { /* Storage is optional. */ }

    const sync = async () => {
      if (disposed || document.hidden) return;
      if (running) { again = true; return; }
      running = true;
      try {
        const work = async () => {
          if (disposed || document.hidden) return;
          if (!ready) {
            const session = await post('session', {});
            if (!session.ok) throw new Error('Session unavailable');
            ready = true;
          }
          try {
            for (const key of Object.keys(localStorage)) {
              if (key.startsWith(prefix)) pendingFrames.current.add(key.slice(prefix.length));
            }
            if (localStorage.getItem('iqra_has_pledged') === 'true') pledgeRef.current = true;
          } catch { /* In-memory events can still sync. */ }
          const frames = Array.from(pendingFrames.current).slice(0,50);
          const response = await post('sync', {frames, pledge: pledgeRef.current});
          if (response.status === 401) ready = false;
          if (!response.ok) throw new Error('Counters unavailable');
          const data = await response.json();
          if (![data.onlineVisitors,data.totalFrames,data.pledgedAttendees].every(n => Number.isSafeInteger(n) && n >= 0)) throw new Error('Invalid totals');
          for (const id of frames) {
            pendingFrames.current.delete(id);
            try { localStorage.removeItem(prefix + id); } catch { /* Retry is idempotent. */ }
          }
          if (disposed) return;
          setTotals(data);
          setLivePaused(false);
          if (data.hasPledged) { pledgeRef.current = true; setHasPledged(true); }
          if (pendingFrames.current.size) again = true;
        };
        if (navigator.locks) await navigator.locks.request('iqra-live-session', work);
        else await work();
      } catch { if (!disposed) setLivePaused(true); }
      finally {
        running = false;
        if (again && !disposed) { again = false; void sync(); }
      }
    };
    const offline = () => setLivePaused(true);
    refresh.current = sync;
    void sync();
    const timer = window.setInterval(sync, 30000);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('online', sync);
    window.addEventListener('offline', offline);
    return () => {
      disposed = true;
      refresh.current = () => {};
      clearInterval(timer);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('online', sync);
      window.removeEventListener('offline', offline);
    };
  }, []);

  const recordPledge = useCallback(() => {
    pledgeRef.current = true;
    setHasPledged(true);
    try { localStorage.setItem('iqra_has_pledged','true'); } catch { /* Storage is optional. */ }
    refresh.current();
    setLatestToast({id:String(Date.now()),action:'pledge',time:Date.now()});
  }, []);

  const recordFrameCreated = useCallback(() => {
    const id = crypto.randomUUID();
    pendingFrames.current.add(id);
    try { localStorage.setItem('iqra_pending_frame:' + id,'1'); } catch { /* Keep it in memory. */ }
    refresh.current();
  }, []);

  const dismissToast = useCallback(() => {
    setLatestToast(null);
  }, []);

  return (
    <LiveTrackingContext.Provider
      value={{
        livePaused,
        totalVisitors: totals?.totalVisitors ?? null,
        countries: totals?.countries ?? [],
        onlineVisitors: totals?.onlineVisitors ?? null,
        totalFrames: totals?.totalFrames ?? null,
        pledgedAttendees: totals?.pledgedAttendees ?? null,
        hasPledged,
        latestToast,
        recordPledge,
        recordFrameCreated,
        dismissToast,
      }}
    >
      {children}
    </LiveTrackingContext.Provider>
  );
};

export const useLiveTracking = (): LiveTrackingContextType => {
  const context = useContext(LiveTrackingContext);
  if (!context) {
    throw new Error('useLiveTracking must be used within a LiveTrackingProvider');
  }
  return context;
};
