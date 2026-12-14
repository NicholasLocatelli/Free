import type { JourneyRepository } from "../data/JourneyRepository";
import type { SettingsRepository } from "../data/SettingsRepository";
import { createJourneyStore } from "../state/journeyStore";
import { JourneyStoreProvider } from "../state/JourneyStoreProvider";
import { SettingsProvider } from "../state/SettingsProvider";
import { RemindersProvider } from "../features/reminders/RemindersProvider";
import { LocaleProvider, type DeviceLocale } from "../features/locale/LocaleProvider";
import type { ReminderScheduler } from "../platform/notifications";
import { createFakeScheduler } from "./fakeScheduler";
import { AppLockProvider } from "../features/lock/AppLockProvider";
import { BlockerProvider } from "../features/blocker/BlockerProvider";
import type { BlockerEngine, BlockerStore } from "../platform/siteBlocker";
import { createFakeBlocker } from "./fakeBlocker";
import type { DeviceAuth } from "../platform/deviceAuth";
import { createFakeDeviceAuth } from "./fakeDeviceAuth";
import { idSequence } from "./fixtures";
import { createMemoryRepository, createMemorySettings } from "./memoryRepository";
import { renderWithTheme } from "./render";
import type { ReactElement } from "react";

interface Options {
  repository?: JourneyRepository;
  settings?: SettingsRepository;
  now?: () => number;
  load?: boolean;
  scheduler?: ReminderScheduler;
  auth?: DeviceAuth;
  /** Defaults to an Italian phone in Italy. */
  device?: DeviceLocale;
  /** Defaults to a device where the blocker is not available. */
  blocker?: { engine: BlockerEngine; store: BlockerStore };
}

export const ITALIAN_PHONE: DeviceLocale = { languages: ["it"], region: "IT" };

/** Renders `ui` with the real store and theme, backed by in-memory repositories. */
export async function renderApp(ui: ReactElement, options: Options = {}) {
  const repository = options.repository ?? createMemoryRepository();
  const settings = options.settings ?? createMemorySettings();
  const store = createJourneyStore({
    repository,
    now: options.now ?? Date.now,
    newId: idSequence(),
  });
  const blocker = options.blocker ?? createFakeBlocker({ available: false });
  if (options.load ?? true) await store.getState().load();
  await renderWithTheme(
    <JourneyStoreProvider store={store}>
      <SettingsProvider settings={settings}>
        <LocaleProvider device={() => options.device ?? ITALIAN_PHONE}>
          <RemindersProvider
            scheduler={options.scheduler ?? createFakeScheduler().scheduler}
            now={options.now ?? Date.now}
          >
            <BlockerProvider
              engine={blocker.engine}
              store={blocker.store}
              {...(options.now ? { now: options.now } : {})}
            >
              <AppLockProvider auth={options.auth ?? createFakeDeviceAuth().auth}>
                {ui}
              </AppLockProvider>
            </BlockerProvider>
          </RemindersProvider>
        </LocaleProvider>
      </SettingsProvider>
    </JourneyStoreProvider>,
  );
  return { store, repository, settings };
}

/** No-op navigation callbacks for screens rendered outside the router. */
export const noActions = {
  onUrge: jest.fn(),
  onRelapse: jest.fn(),
  onHistory: jest.fn(),
  onSettings: jest.fn(),
  onHelp: jest.fn(),
};
