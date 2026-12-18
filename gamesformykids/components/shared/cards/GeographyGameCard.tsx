"use client";
import Image from 'next/image';
import { GameItemCardProps } from "@/lib/types/components/cards";
import FlagCardFrame from "./FlagCardFrame";

export default function GeographyGameCard({ item, onClick, isSelected }: GameItemCardProps) {
  const iso2 = item.id ?? item.name;
  const flagUrl = `https://flagcdn.com/w80/${iso2}.png`;

  return (
    <FlagCardFrame item={item} onClick={onClick} isSelected={isSelected}>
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
    </FlagCardFrame>
  );
}
