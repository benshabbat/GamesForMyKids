"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import { GameItemCardProps } from "@/lib/types/components/cards";
import AnswerCardFrame from "./AnswerCardFrame";

const NAME_TO_CODE: Record<string, string> = {
  france: "fr",
  germany: "de",
  spain: "es",
  italy: "it",
  uk: "gb",
  netherlands: "nl",
  portugal: "pt",
  sweden: "se",
  greece: "gr",
  switzerland: "ch",
  poland: "pl",
  austria: "at",
  usa: "us",
  brazil: "br",
  canada: "ca",
  mexico: "mx",
  argentina: "ar",
  japan: "jp",
  china: "cn",
  india: "in",
  israel: "il",
  turkey: "tr",
  "south-korea": "kr",
  thailand: "th",
  egypt: "eg",
  morocco: "ma",
  "south-africa": "za",
  australia: "au",
  russia: "ru",
  ukraine: "ua",
};

/** White card: the flag image (children), with the Hebrew country name under it when `showName`. */
function FlagCard({
  item, onClick, children, showName = true,
}: GameItemCardProps & { children: ReactNode; showName?: boolean }) {
  return (
    <AnswerCardFrame
      item={item}
      onClick={onClick}
      className="bg-white flex flex-col items-center justify-center p-3 gap-2 border-8 border-white"
    >
      {children}
      {showName && (
        <span className="text-sm md:text-base font-bold text-gray-800 text-center leading-tight">
          {item.hebrew}
        </span>
      )}
    </AnswerCardFrame>
  );
}

/** 'flags': the item name maps to a country code. */
export function FlagsGameCard({ item, onClick }: GameItemCardProps) {
  const code = NAME_TO_CODE[item.name] ?? "un";
  const flagUrl = `https://flagcdn.com/w160/${code}.png`;

  return (
    // The challenge names the country, so the card shows only the flag — with the name it was word matching.
    <FlagCard item={item} onClick={onClick} showName={false}>
      {/* Flag image */}
      <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden rounded-xl">
        <Image
          src={flagUrl}
          alt={`דגל ${item.hebrew || item.name}`}
          fill
          sizes="(max-width: 768px) 33vw, 160px"
          className="object-cover rounded-xl"
          referrerPolicy="no-referrer"
        />
      </div>
    </FlagCard>
  );
}

/** 'geography-flags': the item id (or name) is the ISO-2 code. */
export function GeographyGameCard({ item, onClick }: GameItemCardProps) {
  const iso2 = item.id ?? item.name;
  const flagUrl = `https://flagcdn.com/w80/${iso2}.png`;

  return (
    <FlagCard item={item} onClick={onClick}>
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden rounded-xl">
        <Image
          src={flagUrl}
          alt=""
          width={80}
          height={53}
          className="w-full h-auto object-cover rounded-xl"
          loading="lazy"
        />
      </div>
    </FlagCard>
  );
}

/** 'geography-capitals' / 'geography-continents': the Hebrew answer as text. */
export function GeographyTextCard({ item, onClick }: GameItemCardProps) {
  return (
    <AnswerCardFrame
      item={item}
      onClick={onClick}
      className="bg-white flex items-center justify-center p-4 border-8 border-blue-200"
    >
      <span className="text-xl md:text-2xl font-bold text-blue-800 text-center leading-tight">
        {item.hebrew}
      </span>
    </AnswerCardFrame>
  );
}
