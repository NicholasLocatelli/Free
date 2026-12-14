import { useState } from "react";
import { Platform } from "react-native";
import { count, t, type MessageKey } from "../../i18n";
import { formatDay } from "../../i18n/format";
import { AppText, Button, Card, Chip, ChoiceGroup, ResourceCard, Screen } from "../../ui";
import { toResource } from "../help/content";
import { useCountryHelp } from "../locale/LocaleProvider";
import { useBlocker } from "./BlockerProvider";
import { COMMITMENT_DAYS, isCommitted, type CommitmentDays } from "./blockerState";

type Feedback = { key: MessageKey; vars?: Record<string, string>; error: boolean };

interface BlockerScreenProps {
  onBack: () => void;
  now?: () => number;
}

/**
 * The paid site blocker (D-030). Calm on purpose: no countdowns, no repeated prompts to buy,
 * and the country's free alternatives are always shown.
 */
export function BlockerScreen({ onBack, now = Date.now }: BlockerScreenProps) {
  const blocker = useBlocker();
  const help = useCountryHelp();
  const [commitment, setCommitment] = useState<CommitmentDays | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const { state } = blocker;
  const committed = isCommitted(state, now());
  const freeTools = help ? help.resources.protect.map(toResource) : [];

  const buy = async () => {
    const result = await blocker.purchase();
    setFeedback(
      result === "purchased"
        ? null
        : result === "cancelled"
          ? null
          : { key: "blocker.purchaseFailed", error: true },
    );
  };

  const restore = async () => {
    const owned = await blocker.restore();
    setFeedback(
      owned ? { key: "blocker.restored", error: false } : { key: "blocker.notFound", error: true },
    );
  };

  const enable = async () => {
    const result = await blocker.enable(commitment);
    setFeedback(
      result === "enabled"
        ? null
        : {
            key:
              result === "permission_denied" ? "blocker.permissionDenied" : "blocker.startFailed",
            error: true,
          },
    );
  };

  const disable = async () => {
    await blocker.disable();
    setFeedback(null);
  };

  return (
    <Screen>
      <Button label={t("common.back")} variant="tertiary" onPress={onBack} />
      <AppText variant="display" accessibilityRole="header">
        {t("blocker.title")}
      </AppText>
      <AppText>{t("blocker.intro")}</AppText>
      <AppText color="muted">{t("blocker.limits")}</AppText>

      {!state.purchased && (
        <Card>
          <AppText>{t("blocker.oneTime")}</AppText>
          <Button
            label={
              blocker.price === null
                ? t("blocker.buy")
                : t("blocker.buyPrice", { price: blocker.price })
            }
            onPress={buy}
          />
          <Button label={t("blocker.restore")} variant="tertiary" onPress={restore} />
        </Card>
      )}

      {state.purchased && !state.enabled && (
        <Card>
          <ChoiceGroup label={t("blocker.commitmentTitle")}>
            <Chip
              selection="single"
              label={t("blocker.commitmentNone")}
              selected={commitment === null}
              onPress={() => {
                setCommitment(null);
              }}
            />
            {COMMITMENT_DAYS.map((days) => (
              <Chip
                key={days}
                selection="single"
                label={count("day", days)}
                selected={commitment === days}
                onPress={() => {
                  setCommitment(days);
                }}
              />
            ))}
          </ChoiceGroup>
          <AppText color="muted">{t("blocker.commitmentBody")}</AppText>
          {Platform.OS === "android" && (
            <AppText color="muted">{t("blocker.permissionNote")}</AppText>
          )}
          <Button label={t("blocker.enable")} onPress={enable} />
        </Card>
      )}

      {state.purchased && state.enabled && (
        <Card>
          <AppText variant="bodyStrong" accessibilityLiveRegion="polite">
            {blocker.running ? t("blocker.active") : t("blocker.stopped")}
          </AppText>
          {!blocker.running && (
            <Button
              label={t("blocker.restart")}
              onPress={async () => {
                const result = await blocker.enable(null);
                setFeedback(
                  result === "enabled"
                    ? null
                    : {
                        key:
                          result === "permission_denied"
                            ? "blocker.permissionDenied"
                            : "blocker.startFailed",
                        error: true,
                      },
                );
              }}
            />
          )}
          {committed && state.commitmentEndsAt !== null ? (
            <AppText color="muted">
              {t("blocker.committedUntil", { date: formatDay(state.commitmentEndsAt) })}
            </AppText>
          ) : (
            <Button label={t("blocker.disable")} variant="secondary" onPress={disable} />
          )}
          {Platform.OS === "android" && <AppText color="muted">{t("blocker.alwaysOnTip")}</AppText>}
        </Card>
      )}

      {feedback && (
        <AppText
          color={feedback.error ? "warning" : "success"}
          accessibilityRole={feedback.error ? "alert" : "text"}
          accessibilityLiveRegion="polite"
        >
          {t(feedback.key, feedback.vars)}
        </AppText>
      )}

      {freeTools.length > 0 && (
        <>
          <AppText variant="heading" accessibilityRole="header">
            {t("blocker.freeTitle")}
          </AppText>
          <AppText color="muted">{t("blocker.freeBody")}</AppText>
          {freeTools.map((resource) => (
            <ResourceCard key={resource.name} resource={resource} />
          ))}
        </>
      )}
    </Screen>
  );
}
