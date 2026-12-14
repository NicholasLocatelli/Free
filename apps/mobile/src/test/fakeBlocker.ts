import type {
  BlockerEngine,
  BlockerStore,
  PurchaseResult,
  StartResult,
} from "../platform/siteBlocker";

/** Simulated filter and store, recording what the app asked for. */
interface FakeBlockerOptions {
  available?: boolean;
  owned?: boolean;
  purchase?: PurchaseResult;
  start?: StartResult;
  price?: string | null;
}

export function createFakeBlocker({
  available = true,
  owned = false,
  purchase = "purchased",
  start = "started",
  price = "4,99 €",
}: FakeBlockerOptions = {}) {
  const state = { running: false, starts: 0, stops: 0, purchases: 0, owned, start, purchase };
  const engine: BlockerEngine = {
    isSupported: () => available,
    start: () => {
      state.starts++;
      if (state.start === "started") state.running = true;
      return Promise.resolve(state.start);
    },
    stop: () => {
      state.stops++;
      state.running = false;
      return Promise.resolve();
    },
    isRunning: () => Promise.resolve(state.running),
  };
  const store: BlockerStore = {
    isAvailable: () => available,
    price: () => Promise.resolve(price),
    purchase: () => {
      state.purchases++;
      if (state.purchase === "purchased") state.owned = true;
      return Promise.resolve(state.purchase);
    },
    restore: () => Promise.resolve(state.owned),
  };
  return { engine, store, state };
}
