import type { ReactElement } from 'react';
import { BaseIconProps } from '@/lib/types/components/icons';

/** Wraps one shape in the 120×120 svg canvas all the shape icons share. */
const shapeIcon = (shape: ReactElement) =>
  function ShapeIcon({ size = 120, className = "" }: BaseIconProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
        {shape}
      </svg>
    );
  };

export const CircleIcon = shapeIcon(<circle cx="60" cy="60" r="50" fill="currentColor" />);

export const SquareIcon = shapeIcon(<rect x="10" y="10" width="100" height="100" rx="8" fill="currentColor" />);

export const TriangleIcon = shapeIcon(<polygon points="60,10 110,100 10,100" fill="currentColor" />);

export const RectangleIcon = shapeIcon(<rect x="10" y="35" width="100" height="50" rx="8" fill="currentColor" />);

export const StarIcon = shapeIcon(
  <polygon
    points="60,10 73,40 105,40 79,60 90,95 60,75 30,95 41,60 15,40 47,40"
    fill="currentColor"
  />,
);

export const HeartIcon = shapeIcon(
  <path
    d="M60,105 C60,105 15,75 15,45 C15,30 25,20 40,20 C50,20 60,30 60,30 C60,30 70,20 80,20 C95,20 105,30 105,45 C105,75 60,105 60,105 Z"
    fill="currentColor"
  />,
);

export const DiamondIcon = shapeIcon(<polygon points="60,10 110,60 60,110 10,60" fill="currentColor" />);

export const OvalIcon = shapeIcon(<ellipse cx="60" cy="60" rx="50" ry="30" fill="currentColor" />);
