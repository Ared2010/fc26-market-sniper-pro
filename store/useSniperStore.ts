import { create } from 'zustand';

interface SniperState {
  pollingIntervalMs: number;
  isPollingEnabled: boolean;
  lastScanAt: string | null;
  setPollingInterval: (ms: number) => void;
  togglePolling: (enabled: boolean) => void;
  setLastScanAt: (iso: string) => void;
}

const DEFAULT_INTERVAL = Number(
  process.env.NEXT_PUBLIC_SNIPER_POLLING_INTERVAL_MS ?? 15_000
);

/** Store per lo stato configurabile dello Sniper Mode (polling automatico). */
export const useSniperStore = create<SniperState>((set) => ({
  pollingIntervalMs: DEFAULT_INTERVAL,
  isPollingEnabled: true,
  lastScanAt: null,
  setPollingInterval: (ms) => set({ pollingIntervalMs: ms }),
  togglePolling: (enabled) => set({ isPollingEnabled: enabled }),
  setLastScanAt: (iso) => set({ lastScanAt: iso }),
}));
