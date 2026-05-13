import GameClient from "@/components/GameClient";
import data from "@/../public/data/prompts.json";
import stylesData from "@/../public/data/styles.json";

export default function PlayPage() {
  return <GameClient mode="recall" prompts={data.prompts} styles={stylesData.styles} />;
}
