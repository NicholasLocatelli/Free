import type { HelpSectionId, SectionText } from "./sections";

/** Help Center texts in English. Same rules as the Italian source (text/it.ts). */
export const EN_SECTIONS: Readonly<Record<HelpSectionId, SectionText>> = {
  urge: {
    title: "I have an urge right now",
    summary: "Things you can do in the next few minutes.",
    body: [
      "Urges tend to rise, peak and then fade. You don't have to decide anything right now.",
      "• Wait 15 minutes and watch the urge without acting on it.",
      "• Breathe slowly for a minute.",
      "• Change your surroundings: go out, walk, move away from your phone or the place where you gamble.",
      "• Text or call someone you trust.",
      "• Remember why you started this journey.",
      "• Make it harder to reach money and cards straight away.",
      'From the Today screen, "I have an urge" guides you through breathing and waiting.',
    ],
  },
  "after-relapse": {
    title: "I gambled",
    summary: "What you can do after a relapse.",
    body: [
      "A relapse does not erase the progress you have made. Your previous periods and the milestones you reached stay in your history.",
      "• If you can, record the relapse: it helps you recognise difficult moments.",
      "• Think about what came before: a feeling, a place, a person, money being available.",
      "• Talking to someone you trust can help.",
      "• If you are worried about the money spent, a treatment service can help with that too.",
    ],
  },
  professional: {
    title: "Find professional help",
    summary: "Services, helplines and groups.",
    body: [
      "You don't have to face this alone: there are specialised services, helplines and self-help groups.",
    ],
  },
  protect: {
    title: "Tools to protect yourself",
    summary: "Fewer chances to gamble.",
    body: [
      "Putting distance between you and gambling makes difficult moments easier to get through.",
      "• Many banks let you set limits or blocks on payments: ask yours.",
      "• Turn off notifications, emails and apps from betting sites or casinos.",
    ],
  },
  emergency: {
    title: "If you are in danger",
    summary: "Emergencies and someone to talk to now.",
    body: [
      "If you or someone else is in immediate danger, call the emergency number now.",
      "If you are struggling and need to talk, there are people who will listen.",
    ],
  },
  faq: {
    title: "Frequently asked questions",
    summary: "Privacy, the money estimate, relapses.",
    body: [],
    faq: [
      {
        question: "Is this app a form of therapy?",
        answer:
          'No. It is a personal tool to follow your journey. For professional support you can contact the services listed in "Find professional help".',
      },
      {
        question: "If I relapse, do I lose everything?",
        answer:
          "No. The previous period stays in your history with its milestones, and the total time keeps counting.",
      },
      {
        question: "Who can see my data?",
        answer:
          "No one: it stays on this phone. The app has no accounts and does not send your data over the internet.",
      },
      {
        question: "Is the money shown real?",
        answer:
          "It is an estimate based on what you told us. You can change it or turn it off in Settings.",
      },
      {
        question: "Can I change the start date?",
        answer: "Yes, in Settings → Start of the current period.",
      },
    ],
  },
  about: {
    title: "About the app",
    summary: "What it does and what it doesn't.",
    body: [
      "This app is not therapy and does not replace a professional.",
      "It is not a medical device: it does not diagnose, treat or prevent any disease or disorder. For an assessment, talk to a doctor or an addiction service.",
      "Your data stays on your phone: no account, no advertising, nothing sent over the internet.",
      "Sources of help are checked against official sources; each card shows the source and the date it was checked.",
      "Free is an independent project: it is not affiliated with or endorsed by the organisations and services it mentions, and only shows their public contact details.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    summary: "What data the app uses and where it stays.",
    body: [
      "Developer and data controller: Nicholas Locatelli. To get in touch, use the email address shown on the app's store page.",
      "In short: the app needs no sign-up and never asks for your name, email or phone number. Everything you enter stays on this phone only. The app sends no data to any server, uses no analytics or advertising, and never sells or shares data.",
      "Data you enter, kept in the app's private storage on this phone:",
      "• Your journey: start dates, periods, relapses, urges and notes.",
      "• The money estimate, if you turn it on.",
      "• Preferences: language, country, theme, reminders, app lock.",
      "This data may be about your health. That is why it never leaves the phone and nobody, not even the developer, can read it.",
      'The data is excluded from automatic system backups. If you create a file with "Export to a file", you choose where to keep it: the file is not encrypted, and anyone who can open it can read it.',
      "Permissions: notifications are used only for the reminders you turn on, and their text never reveals what the app is about. The fingerprint, face or PIN for the app lock is checked by the operating system: the app never receives or stores it.",
      "Numbers and websites in the Help section open in your phone or browser only when you tap them. From then on, those services' own policies apply.",
      "You can delete everything at any time from Settings → Privacy and data → Delete all data, or by uninstalling the app.",
      "If this policy changes, the new version will be on this page and on the app's store page. Version of 14 December 2026.",
    ],
  },
};
