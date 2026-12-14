import { useRouter } from "expo-router";
import { useSosHelplines } from "../../src/features/help/helpline";
import { SosScreen } from "../../src/features/sos/SosScreen";

export default function Sos() {
  const router = useRouter();
  const helplines = useSosHelplines();
  return (
    <SosScreen
      helplines={helplines}
      onRecord={() => {
        router.replace("/urge/new");
      }}
      onHelp={() => {
        router.push("/help");
      }}
      onClose={() => {
        router.back();
      }}
    />
  );
}
