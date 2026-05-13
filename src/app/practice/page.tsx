import GameClient from "@/components/GameClient";
import data from "@/../public/data/prompts.json";
import stylesData from "@/../public/data/styles.json";

export default function PracticePage() {
  return <GameClient mode="practice" prompts={data.prompts} styles={stylesData.styles} />;
}
