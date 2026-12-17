'use client';
import type { DotToDotPicture } from '../types';

/** Radius (in viewBox units) of the invisible tap target around the next dot. */
const NEXT_DOT_HIT_RADIUS = 24;

interface Props {
  picture: DotToDotPicture;
  connected: number;
  onDotClick: (index: number) => void;
}

export default function DotToDotBoard({ picture, connected, onDotClick }: Props) {
  const { points, closed } = picture;
  const isComplete = connected === points.length;

  const segments: [number, number][] = [];
  for (let i = 0; i < connected - 1; i++) segments.push([i, i + 1]);
  if (isComplete && closed) segments.push([points.length - 1, 0]);

  const centroidX = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const centroidY = points.reduce((sum, p) => sum + p.y, 0) / points.length;

  const [, , vbWidth, vbHeight] = picture.viewBox.split(' ').map(Number);

  return (
    <svg
      viewBox={picture.viewBox}
      className="w-full max-w-sm aspect-square bg-white rounded-3xl shadow-lg select-none"
      role="img"
      aria-label={picture.title}
    >
      {/* The picture is the reward, so like the emoji below it is only revealed once
          every dot is connected — drawn behind the dots it would give the answer away. */}
      {isComplete && picture.imageSrc && (
        <image
          href={picture.imageSrc}
          x={0} y={0}
          width={vbWidth} height={vbHeight}
          preserveAspectRatio="xMidYMid meet"
          data-testid="picture-reveal"
        />
      )}

      {segments.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={points[a]!.x} y1={points[a]!.y}
          x2={points[b]!.x} y2={points[b]!.y}
          stroke="#7c3aed" strokeWidth={3} strokeLinecap="round"
        />
      ))}

      {isComplete && !picture.imageSrc && (
        <text
          x={centroidX}
          y={centroidY}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={48}
        >
          {picture.emoji}
        </text>
      )}

      {points.map((p, i) => {
        const isDone = i < connected;
        const isNext = i === connected;
        return (
          <g key={i} onClick={() => onDotClick(i)} className="cursor-pointer">
            <circle
              cx={p.x} cy={p.y}
              r={isNext ? 14 : 10}
              fill={isDone ? '#a78bfa' : '#fff'}
              stroke="#7c3aed"
              strokeWidth={2}
              className={isNext ? 'animate-pulse' : undefined}
            />
            {!isDone && (
              <text
                x={p.x} y={p.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={12}
                fontWeight="bold"
                fill="#4c1d95"
              >
                {i + 1}
              </text>
            )}
          </g>
        );
      })}

      {/* Finger-sized tap target for the dot to tap next, drawn last so it sits on top of
          neighbouring dots (a 10-unit dot is only ~20px wide on a phone). */}
      {!isComplete && points[connected] && (
        <circle
          cx={points[connected].x}
          cy={points[connected].y}
          r={NEXT_DOT_HIT_RADIUS}
          fill="transparent"
          className="cursor-pointer"
          onClick={() => onDotClick(connected)}
          data-testid="next-dot-hit"
        />
      )}
    </svg>
  );
}
