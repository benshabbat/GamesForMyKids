"use client";
import type { ReactNode } from "react";
import { GameItemCardProps } from "@/lib/types/components/cards";

/**
 * Square answer-card button shared by the flag, geography and photo cards.
 * `className` adds the card's own background, layout and border colour.
 */
type Props = GameItemCardProps & { className: string; children: ReactNode };

export default function AnswerCardFrame({ item, onClick, className, children }: Props) {
  return (
    <button
      onClick={() => onClick(item)}
      aria-label={item.hebrew || item.name}
      className={`
        w-full aspect-square rounded-3xl cursor-pointer transition-[transform,box-shadow] duration-300
        transform hover:scale-110 shadow-xl hover:shadow-2xl
        ${className}
      `}
    >
      {children}
    </button>
  );
}
