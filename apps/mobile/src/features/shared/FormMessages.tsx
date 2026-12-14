import { t, type MessageKey } from "../../i18n";
import { AppText } from "../../ui";

/** Outcome of an action on a settings screen: a confirmation or an error, with its message. */
export interface Feedback {
  key: MessageKey;
  vars?: Readonly<Record<string, string | number>>;
  error: boolean;
}

/** Announces the outcome of an action; errors are read out as alerts. */
export function FeedbackText({ feedback }: { feedback: Feedback | null }) {
  if (feedback === null) return null;
  return (
    <AppText
      color={feedback.error ? "warning" : "success"}
      accessibilityRole={feedback.error ? "alert" : "text"}
      accessibilityLiveRegion="polite"
    >
      {t(feedback.key, feedback.vars)}
    </AppText>
  );
}

/** A form validation or save error, read out as an alert. */
export function ErrorText({ error }: { error: MessageKey | null }) {
  if (error === null) return null;
  return (
    <AppText color="warning" accessibilityRole="alert">
      {t(error)}
    </AppText>
  );
}
