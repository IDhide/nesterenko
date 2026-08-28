const CLAY = "#b56b5c";
const WOOD = "#a07c58";
const OLIVE = "#6f7a52";

import type { CSSProperties } from "react";

type Props = {
  /** Индекс этапа 0–4: сетка, контуры стен, свет, размерные линии, фактуры */
  stage: number;
  className?: string;
};

/**
 * Лайн-арт иллюстрации этапов работы: чертёжная стилистика,
 * линии «дорисовываются» при смене этапа (CSS-анимация, pathLength-трюк).
 */
export default function StageVisual({ stage, className = "" }: Props) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "square" as const,
  };

  if (stage === 0) {
    // Сетка: чертёжная сетка с акцентной ячейкой
    return (
      <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
        {[20, 60, 100, 140, 180, 220].map((x, i) => (
          <path
            key={x}
            d={`M${x} 16 V144`}
            pathLength={1}
            data-draw
            style={{ "--d": `${i * 90}ms` } as CSSProperties}
            {...common}
            strokeWidth={1.25}
            opacity={0.45}
          />
        ))}
        {[16, 48, 80, 112, 144].map((y, i) => (
          <path
            key={y}
            d={`M20 ${y} H220`}
            pathLength={1}
            data-draw
            style={{ "--d": `${540 + i * 90}ms` } as CSSProperties}
            {...common}
            strokeWidth={1.25}
            opacity={0.45}
          />
        ))}
        <rect
          x="100"
          y="48"
          width="40"
          height="32"
          fill={CLAY}
          opacity={0.85}
          data-fade
          style={{ "--d": "1.1s" } as CSSProperties}
        />
      </svg>
    );
  }

  if (stage === 1) {
    // Контуры стен: план с дверными дугами
    return (
      <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
        <path
          d="M24 20 H216 V140 H180"
          pathLength={1}
          data-draw
          style={{ "--d": "0ms" } as CSSProperties}
          {...common}
        />
        <path
          d="M140 140 H24 V20"
          pathLength={1}
          data-draw
          style={{ "--d": "400ms" } as CSSProperties}
          {...common}
        />
        <path
          d="M120 20 V72 M120 104 V140"
          pathLength={1}
          data-draw
          style={{ "--d": "800ms" } as CSSProperties}
          {...common}
        />
        <g {...common} strokeWidth={1.5}>
          <path
            d="M120 72 H152"
            pathLength={1}
            data-draw
            style={{ "--d": "1s" } as CSSProperties}
          />
          <path
            d="M152 72 A32 32 0 0 1 120 104"
                        data-fade
            strokeDasharray="4 4"
            style={{ "--d": "1.15s" } as CSSProperties}
          />
          <path
            d="M180 140 V108"
            pathLength={1}
            data-draw
            style={{ "--d": "1.3s" } as CSSProperties}
          />
          <path
            d="M140 140 A40 40 0 0 1 180 108"
                        data-fade
            strokeDasharray="4 4"
            style={{ "--d": "1.45s" } as CSSProperties}
          />
        </g>
      </svg>
    );
  }

  if (stage === 2) {
    // Свет: подвесной светильник и тёплое пятно света на полу
    return (
      <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
        <path
          d="M24 24 H216"
          pathLength={1}
          data-draw
          style={{ "--d": "0ms" } as CSSProperties}
          {...common}
        />
        <path
          d="M120 24 V56"
          pathLength={1}
          data-draw
          style={{ "--d": "300ms" } as CSSProperties}
          {...common}
        />
        <path
          d="M104 56 L112 84 H128 L136 56"
          pathLength={1}
          data-draw
          style={{ "--d": "500ms" } as CSSProperties}
          {...common}
        />
        <g {...common} strokeWidth={1.5} stroke={CLAY}>
          <path
            d="M112 88 L84 128 M128 88 L156 128"
                        data-fade
            strokeDasharray="5 5"
            style={{ "--d": "800ms" } as CSSProperties}
          />
        </g>
        <ellipse
          cx="120"
          cy="132"
          rx="40"
          ry="9"
          fill={CLAY}
          opacity={0.3}
          data-fade
          style={{ "--d": "1.1s" } as CSSProperties}
        />
      </svg>
    );
  }

  if (stage === 3) {
    // Размерные линии: стена с выносками и стрелками
    return (
      <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
        <g {...common} strokeWidth={1.5}>
          <path
            d="M32 28 V48 M208 28 V48"
            pathLength={1}
            data-draw
            style={{ "--d": "0ms" } as CSSProperties}
          />
          <path
            d="M32 38 H208"
            pathLength={1}
            data-draw
            style={{ "--d": "200ms" } as CSSProperties}
          />
          <path
            d="M32 38 L44 34 M32 38 L44 42 M208 38 L196 34 M208 38 L196 42"
            pathLength={1}
            data-draw
            strokeLinecap="round"
            style={{ "--d": "500ms" } as CSSProperties}
          />
        </g>
        <path
          d="M32 72 H104 M136 72 H208 V128 H32 V72"
          pathLength={1}
          data-draw
          style={{ "--d": "700ms" } as CSSProperties}
          {...common}
        />
        <g {...common} strokeWidth={1.5}>
          <path
            d="M104 72 V104"
            pathLength={1}
            data-draw
            style={{ "--d": "1.15s" } as CSSProperties}
          />
          <path
            d="M104 104 A32 32 0 0 0 136 72"
                        data-fade
            strokeDasharray="4 4"
            style={{ "--d": "1.3s" } as CSSProperties}
          />
        </g>
      </svg>
    );
  }

  // Фактуры: образцы материалов — терракота, дерево, лён, штриховка
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
      <circle cx="64" cy="60" r="26" fill={CLAY} opacity={0.85} data-fade style={{ "--d": "0ms" } as CSSProperties} />
      <circle cx="112" cy="76" r="26" fill={WOOD} opacity={0.8} data-fade style={{ "--d": "200ms" } as CSSProperties} />
      <circle cx="160" cy="60" r="26" fill={OLIVE} opacity={0.7} data-fade style={{ "--d": "400ms" } as CSSProperties} />
      <g {...common} strokeWidth={1.25} opacity={0.6}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${152 + i * 11} 134 L${168 + i * 11} 108`}
            pathLength={1}
            data-draw
            style={{ "--d": `${700 + i * 90}ms` } as CSSProperties}
          />
        ))}
      </g>
      <path
        d="M48 112 H104"
        pathLength={1}
        data-draw
        style={{ "--d": "700ms" } as CSSProperties}
        {...common}
        strokeWidth={1.5}
      />
      <path
        d="M48 122 H88"
        pathLength={1}
        data-draw
        style={{ "--d": "800ms" } as CSSProperties}
        {...common}
        strokeWidth={1.5}
        opacity={0.5}
      />
    </svg>
  );
}
