import { useCountryHelp } from "../locale/LocaleProvider";
import type { SosHelpline } from "../sos/SosScreen";
import type { CountryResource } from "./countries";
import type { Localized } from "./localized";
import { localize } from "./localized";

function toSosHelpline(resource: CountryResource, shortName: Localized): SosHelpline | null {
  if (resource.phone === undefined) return null;
  return {
    name: localize(shortName),
    phone: resource.phone,
    ...(resource.hours ? { hours: localize(resource.hours) } : {}),
  };
}

/** The current country's helplines for the urge screen, main one first; empty when none is verified. */
export function useSosHelplines(): SosHelpline[] {
  const help = useCountryHelp();
  if (!help) return [];
  const second = help.secondHelpline;
  return [
    toSosHelpline(help.helpline, help.helplineShortName),
    second ? toSosHelpline(second.resource, second.shortName) : null,
  ].filter((h): h is SosHelpline => h !== null);
}
