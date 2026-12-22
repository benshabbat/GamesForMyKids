import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const ROAD_SAFETY_CONSTANTS: Record<string, BaseGameItem> = {
  TRAFFIC_LIGHT_RED: { name: "traffic-light-red", hebrew: "רמזור אדום", hebrewNikud: "רַמְזוֹר אָדֹם", english: "Red Light", emoji: "🔴", color: "bg-red-500" },
  TRAFFIC_LIGHT_YELLOW: { name: "traffic-light-yellow", hebrew: "רמזור צהוב", hebrewNikud: "רַמְזוֹר צָהֹב", english: "Yellow Light", emoji: "🟡", color: "bg-yellow-500" },
  TRAFFIC_LIGHT_GREEN: { name: "traffic-light-green", hebrew: "רמזור ירוק", hebrewNikud: "רַמְזוֹר יָרֹק", english: "Green Light", emoji: "🟢", color: "bg-green-500" },
  CROSSWALK: { name: "crosswalk", hebrew: "מעבר חצייה", hebrewNikud: "מַעֲבַר חֲצִיָּה", english: "Crosswalk", emoji: "🚸", color: "bg-blue-500" },
  STOP_SIGN: { name: "stop-sign", hebrew: "תמרור עצור", hebrewNikud: "תַּמְרוּר עֲצוֹר", english: "Stop Sign", emoji: "🛑", color: "bg-red-600" },
  HELMET: { name: "helmet", hebrew: "קסדה", hebrewNikud: "קַסְדָּה", english: "Helmet", emoji: "⛑️", color: "bg-yellow-600" },
  BUS_STOP: { name: "bus-stop", hebrew: "תחנת אוטובוס", hebrewNikud: "תַּחֲנַת אוֹטוֹבּוּס", english: "Bus Stop", emoji: "🚏", color: "bg-black" },
  PEDESTRIAN: { name: "pedestrian", hebrew: "הולך רגל", hebrewNikud: "הוֹלֵךְ רֶגֶל", english: "Pedestrian", emoji: "🚶", color: "bg-blue-400" },
  SCHOOL_ZONE: { name: "school-zone", hebrew: "אזור בית ספר", hebrewNikud: "אֵזוֹר בֵּית סֵפֶר", english: "School Zone", emoji: "🏫", color: "bg-green-600" },
  WARNING_SIGN: { name: "warning-sign", hebrew: "תמרור אזהרה", hebrewNikud: "תַּמְרוּר אַזְהָרָה", english: "Warning Sign", emoji: "⚠️", color: "bg-orange-500" },
};

export const ROAD_SAFETY_ITEMS = createItemsList(ROAD_SAFETY_CONSTANTS);
