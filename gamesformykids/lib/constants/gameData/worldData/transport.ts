import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const TRANSPORT_CONSTANTS: Record<string, BaseGameItem> = {
  CAR: { name: "car", hebrew: "מכונית", hebrewNikud: "מְכוֹנִית", english: "Car", emoji: "🚗", color: "bg-red-500" },
  BUS: { name: "bus", hebrew: "אוטובוס", hebrewNikud: "אוֹטוֹבּוּס", english: "Bus", emoji: "🚌", color: "bg-orange-500" },
  TRAIN: { name: "train", hebrew: "רכבת", hebrewNikud: "רַכֶּבֶת", english: "Train", emoji: "🚂", color: "bg-green-500" },
  AIRPLANE: { name: "airplane", hebrew: "מטוס", hebrewNikud: "מָטוֹס", english: "Airplane", emoji: "✈️", color: "bg-blue-500" },
  SHIP: { name: "ship", hebrew: "ספינה", hebrewNikud: "סְפִינָה", english: "Ship", emoji: "🚢", color: "bg-cyan-500" },
  BICYCLE: { name: "bicycle", hebrew: "אופניים", hebrewNikud: "אוֹפַנַּיִם", english: "Bicycle", emoji: "🚲", color: "bg-green-400" },
  MOTORCYCLE: { name: "motorcycle", hebrew: "אופנוע", hebrewNikud: "אוֹפַנּוֹעַ", english: "Motorcycle", emoji: "🏍️", color: "bg-black" },
  TRUCK: { name: "truck", hebrew: "משאית", hebrewNikud: "מַשָּׂאִית", english: "Truck", emoji: "🚚", color: "bg-gray-600" },
  HELICOPTER: { name: "helicopter", hebrew: "מסוק", hebrewNikud: "מַסּוֹק", english: "Helicopter", emoji: "🚁", color: "bg-purple-500" },
  TAXI: { name: "taxi", hebrew: "מונית", hebrewNikud: "מוֹנִית", english: "Taxi", emoji: "🚕", color: "bg-yellow-500" },
};

export const ALL_TRANSPORTS = createItemsList(TRANSPORT_CONSTANTS);
