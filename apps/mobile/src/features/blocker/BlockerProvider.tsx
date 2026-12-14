import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AppState } from "react-native";
import type { BlockerEngine, BlockerStore } from "../../platform/siteBlocker";
import { useSettings } from "../../state/SettingsProvider";
import {
  BLOCKER_SETTINGS_KEY,
  DEFAULT_BLOCKER_STATE,
  deserializeBlockerState,
  disableBlocker,
  enableBlocker,
  serializeBlockerState,
  type BlockerState,
  type CommitmentDays,
} from "./blockerState";

export type EnableOutcome = "enabled" | "not_purchased" | "permission_denied" | "failed";
export type DisableOutcome = "disabled" | "in_commitment" | "not_enabled";
export type PurchaseOutcome = "purchased" | "cancelled" | "failed";

interface BlockerContextValue {
  /** True only where both the filter and the store purchase work on this device. */
  available: boolean;
  state: BlockerState;
  /** False when the blocker should be on but the system stopped it (e.g. VPN switched off). */
  running: boolean;
  price: string | null;
  purchase: () => Promise<PurchaseOutcome>;
  /** True when the store found a previous purchase. */
  restore: () => Promise<boolean>;
  enable: (commitment: CommitmentDays | null) => Promise<EnableOutcome>;
  disable: () => Promise<DisableOutcome>;
  /** Stops the filter and forgets the local state (after "delete all data"). */
  reset: () => Promise<void>;
}

const BlockerContext = createContext<BlockerContextValue | null>(null);

interface BlockerProviderProps {
  engine: BlockerEngine;
  store: BlockerStore;
  now?: () => number;
  children: ReactNode;
}

export function BlockerProvider({ engine, store, now = Date.now, children }: BlockerProviderProps) {
  const settings = useSettings();
  const available = engine.isSupported() && store.isAvailable();
  const [state, setState] = useState<BlockerState>(DEFAULT_BLOCKER_STATE);
  const [running, setRunning] = useState(false);
  const [price, setPrice] = useState<string | null>(null);

  const save = useCallback(
    async (next: BlockerState) => {
      setState(next);
      await settings.set(BLOCKER_SETTINGS_KEY, serializeBlockerState(next)).catch(() => undefined);
    },
    [settings],
  );

  useEffect(() => {
    if (!available) return;
    let active = true;
    const refresh = () => {
      Promise.all([
        settings.get(BLOCKER_SETTINGS_KEY).catch(() => null),
        engine.isRunning().catch(() => false),
      ])
        .then(([raw, isRunning]) => {
          if (!active) return;
          setState(deserializeBlockerState(raw));
          setRunning(isRunning);
        })
        .catch(() => undefined);
    };
    refresh();
    store
      .price()
      .then((value) => {
        if (active) setPrice(value);
      })
      .catch(() => undefined);
    // The system can stop the filter while Free is in the background: re-check on return.
    const subscription = AppState.addEventListener("change", (appState) => {
      if (appState === "active") refresh();
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, [available, settings, engine, store]);

  const purchase = useCallback(async (): Promise<PurchaseOutcome> => {
    const result = await store.purchase().catch(() => "failed" as const);
    if (result === "purchased") await save({ ...state, purchased: true });
    return result;
  }, [store, save, state]);

  const restore = useCallback(async () => {
    const owned = await store.restore().catch(() => false);
    if (owned) await save({ ...state, purchased: true });
    return owned;
  }, [store, save, state]);

  const enable = useCallback(
    async (commitment: CommitmentDays | null): Promise<EnableOutcome> => {
      const next = enableBlocker(state, commitment, now());
      if (!next.ok) return next.error;
      const started = await engine.start().catch(() => "failed" as const);
      if (started !== "started") return started;
      setRunning(true);
      await save(next.value);
      return "enabled";
    },
    [state, now, engine, save],
  );

  const disable = useCallback(async (): Promise<DisableOutcome> => {
    const next = disableBlocker(state, now());
    if (!next.ok) return next.error;
    await engine.stop().catch(() => undefined);
    setRunning(false);
    await save(next.value);
    return "disabled";
  }, [state, now, engine, save]);

  const reset = useCallback(async () => {
    await engine.stop().catch(() => undefined);
    setRunning(false);
    setState(DEFAULT_BLOCKER_STATE);
  }, [engine]);

  const value = useMemo(
    () => ({ available, state, running, price, purchase, restore, enable, disable, reset }),
    [available, state, running, price, purchase, restore, enable, disable, reset],
  );
  return <BlockerContext value={value}>{children}</BlockerContext>;
}

export function useBlocker(): BlockerContextValue {
  const context = useContext(BlockerContext);
  if (!context) throw new Error("useBlocker must be used inside <BlockerProvider>");
  return context;
}
