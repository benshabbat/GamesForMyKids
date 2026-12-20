import { ReactNode } from "react";
import { ComponentTypes } from "@/lib/types";

type StartScreenHeaderProps = ComponentTypes.StartScreenHeaderProps & {
  subTitle: string; // Required in this component
  textColorHeader?: string;
  textColorSubHeader?: string;
  className?: string;
  children?: ReactNode;
};

/**
 * StartScreenHeader - כותרת פשוטה למסכי התחלה
 * ללא תלות בקונטקסט
 */
export default function StartScreenHeader({
  title,
  subTitle,
  textColorHeader = "text-purple-800",
  textColorSubHeader = "text-purple-600",
  className = "",
  children,
}: StartScreenHeaderProps) {
  return (
    <div className={`text-center mb-6 md:mb-8 ${className}`}>
      <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4 text-balance ${textColorHeader}`}>
        {title}
      </h1>
      <p className={`text-lg sm:text-xl md:text-2xl font-medium text-balance ${textColorSubHeader}`}>
        {subTitle}
      </p>
      {children}
    </div>
  );
}
