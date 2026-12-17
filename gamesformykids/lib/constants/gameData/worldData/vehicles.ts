import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary, DEFAULT_GAME_CONFIG, itemByName } from "@/lib/constants/core";
import { TRANSPORT_CONSTANTS } from "./transport";

// Vehicles (retired as a duplicate of transport) shows six of the transport cards;
// three of them keep their own colour and tone.
const transport = (name: string) => itemByName(TRANSPORT_CONSTANTS, name);

export const VEHICLE_CONSTANTS: Record<string, BaseGameItem> = {
  CAR: transport("car"),
  BUS: { ...transport("bus"), color: "bg-yellow-500" },
  TRAIN: transport("train"),
  AIRPLANE: transport("airplane"),
  BICYCLE: { ...transport("bicycle"), color: "bg-purple-500", sound: [294, 370, 440] },
  MOTORCYCLE: { ...transport("motorcycle"), color: "bg-orange-500", sound: [330, 415, 494] },
};

export const ALL_VEHICLES = createItemsList(VEHICLE_CONSTANTS);
export const VEHICLE_HEBREW_PRONUNCIATIONS = createPronunciationDictionary(VEHICLE_CONSTANTS);
export const VEHICLE_GAME_CONSTANTS = DEFAULT_GAME_CONFIG;
