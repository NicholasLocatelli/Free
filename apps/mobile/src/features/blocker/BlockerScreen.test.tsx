import { MS_PER_DAY } from "@free/core";
import { fireEvent, screen, waitFor } from "@testing-library/react-native";
import { createFakeBlocker } from "../../test/fakeBlocker";
import { newJourney, T0 } from "../../test/fixtures";
import { createMemoryRepository, createMemorySettings } from "../../test/memoryRepository";
import { renderApp } from "../../test/renderApp";
import { SettingsScreen } from "../settings/SettingsScreen";
import { BlockerScreen } from "./BlockerScreen";
import { BLOCKER_SETTINGS_KEY, serializeBlockerState } from "./blockerState";

const press = (name: string) => fireEvent.press(screen.getByRole("button", { name }));

async function setup(
  options: {
    blocker?: ReturnType<typeof createFakeBlocker>;
    settings?: ReturnType<typeof createMemorySettings>;
    now?: () => number;
  } = {},
) {
  const blocker = options.blocker ?? createFakeBlocker();
  const settings = options.settings ?? createMemorySettings();
  const now = options.now ?? (() => T0);
  await renderApp(<BlockerScreen onBack={jest.fn()} now={now} />, {
    repository: createMemoryRepository(newJourney()),
    settings,
    now,
    blocker,
  });
  return { blocker, settings };
}

describe("Settings entry", () => {
  it("is hidden where the blocker does not work (Expo Go, platforms not done yet)", async () => {
    await renderApp(<SettingsScreen onOpen={jest.fn()} onBack={jest.fn()} />, {
      repository: createMemoryRepository(newJourney()),
    });
    expect(screen.queryByText("Blocco dei siti di gioco")).toBeNull();
  });

  it("appears where it works", async () => {
    const onOpen = jest.fn();
    await renderApp(<SettingsScreen onOpen={onOpen} onBack={jest.fn()} />, {
      repository: createMemoryRepository(newJourney()),
      blocker: createFakeBlocker(),
    });
    await press("Blocco dei siti di gioco");
    expect(onOpen).toHaveBeenCalledWith("blocker");
  });
});

describe("BlockerScreen", () => {
  it("explains limits and privacy, shows the price and the free alternatives", async () => {
    await setup();
    expect(screen.getByText(/nessun sito visitato viene registrato o inviato/)).toBeOnTheScreen();
    expect(screen.getByText(/È un aiuto, non una garanzia/)).toBeOnTheScreen();
    expect(screen.getByText("Pagamento unico, nessun abbonamento.")).toBeOnTheScreen();
    expect(await screen.findByRole("button", { name: "Acquista · 4,99 €" })).toBeOnTheScreen();
    expect(screen.getByRole("header", { name: "Alternative gratuite" })).toBeOnTheScreen();
    expect(
      screen.getByRole("header", { name: "Autoesclusione dal gioco online (RUA)" }),
    ).toBeOnTheScreen();
  });

  it("buys, then turns on with a commitment that hides the off switch", async () => {
    const { blocker, settings } = await setup();
    await press("Acquista · 4,99 €");
    expect(await screen.findByRole("radio", { name: "Nessun impegno" })).toBeSelected();
    await fireEvent.press(screen.getByRole("radio", { name: "7 giorni" }));
    await press("Attiva il blocco");
    expect(await screen.findByText("Il blocco è attivo.")).toBeOnTheScreen();
    expect(blocker.state.running).toBe(true);
    expect(screen.getByText(/Impegno fino al 8 ottobre 2026/)).toBeOnTheScreen();
    expect(screen.queryByRole("button", { name: "Disattiva il blocco" })).toBeNull();
    expect(await settings.get(BLOCKER_SETTINGS_KEY)).toContain('"enabled":true');
  });

  it("allows turning off without a commitment", async () => {
    const { blocker } = await setup();
    await press("Acquista · 4,99 €");
    await press("Attiva il blocco");
    await press("Disattiva il blocco");
    expect(await screen.findByRole("button", { name: "Attiva il blocco" })).toBeOnTheScreen();
    expect(blocker.state.running).toBe(false);
  });

  it("offers the off switch again once the commitment has ended", async () => {
    const settings = createMemorySettings({
      [BLOCKER_SETTINGS_KEY]: serializeBlockerState({
        purchased: true,
        enabled: true,
        commitmentEndsAt: T0 + MS_PER_DAY,
      }),
    });
    const blocker = createFakeBlocker();
    blocker.state.running = true;
    await setup({ blocker, settings, now: () => T0 + 2 * MS_PER_DAY });
    expect(await screen.findByRole("button", { name: "Disattiva il blocco" })).toBeOnTheScreen();
  });

  it("says when the phone stopped the filter and lets the user restart it", async () => {
    const settings = createMemorySettings({
      [BLOCKER_SETTINGS_KEY]: serializeBlockerState({
        purchased: true,
        enabled: true,
        commitmentEndsAt: null,
      }),
    });
    const blocker = createFakeBlocker();
    await setup({ blocker, settings });
    expect(await screen.findByText(/risulta disattivato dal telefono/)).toBeOnTheScreen();
    await press("Riattiva il blocco");
    expect(await screen.findByText("Il blocco è attivo.")).toBeOnTheScreen();
  });

  it("explains a refused system permission", async () => {
    await setup({ blocker: createFakeBlocker({ start: "permission_denied" }) });
    await press("Acquista · 4,99 €");
    await press("Attiva il blocco");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Senza il permesso del telefono il blocco non può funzionare.",
    );
  });

  it("restores an earlier purchase, or says none was found", async () => {
    await setup({ blocker: createFakeBlocker({ owned: false }) });
    await press("Ripristina acquisti");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Nessun acquisto trovato per questo account dello store.",
    );
  });

  it("unlocks after restoring a purchase", async () => {
    await setup({ blocker: createFakeBlocker({ owned: true }) });
    await press("Ripristina acquisti");
    expect(await screen.findByText("Acquisto ripristinato.")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Attiva il blocco" })).toBeOnTheScreen();
  });

  it("stays locked when the purchase fails", async () => {
    await setup({ blocker: createFakeBlocker({ purchase: "failed" }) });
    await press("Acquista · 4,99 €");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "L'acquisto non è stato completato. Puoi riprovare.",
    );
    await waitFor(() => {
      expect(screen.queryByRole("button", { name: "Attiva il blocco" })).toBeNull();
    });
  });
});
