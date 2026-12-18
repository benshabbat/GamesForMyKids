"use client";
import type { ReactNode } from "react";
import { GameItemCardProps } from "@/lib/types/components/cards";
import { aspectClasses, borderRadiusClasses, hoverClasses, shadowClasses } from "./cardStyleMaps";

/** Shared button frame of the flag cards: the flag image (children) above the Hebrew name. */
type Props = Pick<GameItemCardProps, 'item' | 'onClick' | 'isSelected'> & { children: ReactNode };

export default function FlagCardFrame({ item, onClick, isSelected, children }: Props) {
  return (
    <button
      onClick={() => onClick(item)}
      className={`
        w-full ${aspectClasses.square} ${borderRadiusClasses['3xl']} cursor-pointer transition-[transform,box-shadow] duration-300
        transform ${hoverClasses.scale} ${shadowClasses.xl} ${hoverClasses.glow}
        bg-white flex flex-col items-center justify-center p-3 gap-2
        border-8 ${isSelected ? "border-green-400 ring-4 ring-green-400 ring-offset-4" : "border-white"}
      `}
    >
      {children}
      {/* Country name in Hebrew */}
      <span className="text-sm md:text-base font-bold text-gray-800 text-center leading-tight">
        {item.hebrew}
      </span>
    </button>
  );
}
