import { useRouter } from "expo-router";
import { BlockerScreen } from "../../src/features/blocker/BlockerScreen";

export default function BlockerSettings() {
  const router = useRouter();
  return (
    <BlockerScreen
      onBack={() => {
        router.back();
      }}
    />
  );
}
