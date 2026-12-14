/**
 * Native side of the paid site blocker (D-030, docs/architecture/site-blocker.md).
 *
 * The filter (Android local VPN, iOS Safari rules) and the store purchase arrive in later
 * phases (#25). Until then the device implementations report "unavailable", and the feature
 * stays hidden: no user can see a switch that does nothing.
 */
export type StartResult = "started" | "permission_denied" | "failed";

export interface BlockerEngine {
  /** False where the filter is not built into the app (Expo Go, platforms not done yet). */
  isSupported(): boolean;
  /** May show the system permission prompt (Android VPN). */
  start(): Promise<StartResult>;
  stop(): Promise<void>;
  /** The operating system can stop the filter at any time (e.g. VPN switched off). */
  isRunning(): Promise<boolean>;
}

export type PurchaseResult = "purchased" | "cancelled" | "failed";

/** The one-time purchase, through the app store only. */
export interface BlockerStore {
  isAvailable(): boolean;
  /** Price formatted by the store for the user's country, or null if unknown. */
  price(): Promise<string | null>;
  purchase(): Promise<PurchaseResult>;
  /** True when the store says this account already owns the purchase. */
  restore(): Promise<boolean>;
}

export function createDeviceBlockerEngine(): BlockerEngine {
  return {
    isSupported: () => false,
    start: () => Promise.resolve("failed"),
    stop: () => Promise.resolve(),
    isRunning: () => Promise.resolve(false),
  };
}

export function createDeviceBlockerStore(): BlockerStore {
  return {
    isAvailable: () => false,
    price: () => Promise.resolve(null),
    purchase: () => Promise.resolve("failed"),
    restore: () => Promise.resolve(false),
  };
}
