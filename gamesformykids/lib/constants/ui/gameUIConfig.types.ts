import { GameStep } from "@/lib/types/components";

export interface GameUIConfig {
  title: string;
  subTitle: string;
  itemsTitle: string;
  itemsDescription: string;
  steps: GameStep[];
  colors: {
    background: string;
    /**
     * The start screen is a white card: GenericStartScreen takes its page, title and button
     * colours from `button.from`/`button.to` (see startScreenTheme.ts). `background` still
     * paints the play screen, and `header` tints the challenge icon in ChallengeBox.
     */
    header: string;
    subHeader: string;
    itemsDescription: string;
    button: { from: string; to: string };
    stepsBg: string;
  };
  grid: {
    className: string;
    showSpeaker?: boolean;
  };
  // הוספות עבור AutoGamePage (אופציונליים עם ברירות מחדל)
  challengeTitle?: string;
  challengeIcon?: string;
  /** The challenge shows the item's own emoji in place of challengeIcon and hides its name, which would be the answer. */
  challengePicture?: boolean;
  /** The challenge is a recording of the item (a bark, rain): its name, the answer, is not shown. */
  challengeIsSound?: boolean;
  challengeDescription?: string;
  itemLabel?: string;
  tip?: string;
  tipDescription?: string;
  // מטאדאטה SEO
  metadata?: {
    keywords?: string;
    description?: string;
    ogImagePath?: string;
    twitterImagePath?: string;
  };
}