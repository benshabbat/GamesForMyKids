import { speakItemName as speakItemNameUtil } from "@/lib/utils/game/gameUtils";

interface ItemNameSpeakerConfig {
  customAudio: ((itemName: string) => Promise<void>) | undefined;
  speechEnabled: boolean;
  pronunciations: Readonly<Record<string, string>>;
}

/** Builds the item-name speech function used by useBaseGame (custom audio wins over TTS). */
export function makeItemNameSpeaker({ customAudio, speechEnabled, pronunciations }: ItemNameSpeakerConfig) {
  return async (itemName: string): Promise<void> => {
    if (customAudio) {
      try {
        await customAudio(itemName);
      } catch (error) {
        console.error("Error playing custom audio:", error);
      }
      return;
    }

    if (!speechEnabled) return;

    try {
      await speakItemNameUtil(itemName, (name: string) => {
        const pronunciation = pronunciations[name];
        return pronunciation || name;
      });
    } catch (error) {
      console.error("Error playing item name:", error);
    }
  };
}
