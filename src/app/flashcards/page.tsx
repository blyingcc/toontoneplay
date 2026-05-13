import GameClient from "@/components/GameClient";
import data from "@/../public/data/prompts.json";
import stylesData from "@/../public/data/styles.json";

export default function FlashcardsPage() {
  return <GameClient mode="flashcard" prompts={data.prompts} styles={stylesData.styles} />;
}
