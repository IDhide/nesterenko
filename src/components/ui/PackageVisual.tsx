type Variant = "sketch" | "plan" | "blueprint" | "room";

type Props = {
  variant: Variant;
  /** light — на светлых карточках, dark — на тёмной «Стандартный» */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Тематические лайн-арт визуалы для карточек пакетов:
 * мудборд, план этажа, размерные линии, линейный интерьер.
 * Чистый SVG в палитре сайта, без растровых ассетов.
 */
export default function PackageVisual({
  variant,
  tone = "light",
  className = "",
}: Props) {
  const ink = tone === "dark" ? "#ede6dc" : "#b56b5c";
  const soft = tone === "dark" ? "#a08f7d" : "#a07c58";

  if (variant === "plan") {
    // План этажа: наружные стены, перегородка, дверные проёмы с дугами
    return (
      <svg
        viewBox="0 0 240 140"
        fill="none"
        className={className}
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke={ink} strokeWidth="2.5" strokeLinecap="square">
          {/* Наружные стены, проём в нижней стене */}
          <path d="M12 12 H228 V128 H200" />
          <path d="M160 128 H12 V12" />
          {/* Перегородка с проёмом */}
          <path d="M124 12 V64" />
          <path d="M124 96 V128" />
        </g>
        <g stroke={ink} strokeWidth="1.5">
          {/* Дверь в перегородке: полотно + дуга */}
          <path d="M124 64 H156" />
          <path d="M156 64 A32 32 0 0 1 124 96" strokeDasharray="4 4" />
          {/* Входная дверь: полотно + дуга */}
          <path d="M200 128 V96" />
          <path d="M160 128 A40 40 0 0 1 200 96" strokeDasharray="4 4" />
        </g>
        {/* Оконный проём на левой стене */}
        <g stroke={soft} strokeWidth="1.5">
          <path d="M8 52 V88" />
          <path d="M12 52 V88" stroke={ink} strokeWidth="2.5" />
          <path d="M16 52 V88" />
        </g>
      </svg>
    );
  }

  if (variant === "sketch") {
    // Мудборд: образцы материалов и тонкая арка
    return (
      <svg
        viewBox="0 0 240 96"
        fill="none"
        className={className}
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <rect x="18" y="18" width="56" height="42" rx="6" fill={ink} opacity="0.85" transform="rotate(-4 46 39)" />
        <rect x="60" y="34" width="56" height="42" rx="6" fill={soft} opacity="0.8" transform="rotate(3 88 55)" />
        <circle cx="142" cy="34" r="12" fill={soft} opacity="0.55" />
        <circle cx="142" cy="66" r="12" fill={ink} opacity="0.45" />
        <path
          d="M178 84 V48 A17 17 0 0 1 212 48 V84"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M170 84 H220" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "blueprint") {
    // Размерные линии и фрагмент чертежа
    return (
      <svg
        viewBox="0 0 240 96"
        fill="none"
        className={className}
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke={ink} strokeWidth="1.5">
          {/* Размерная линия с выносками */}
          <path d="M24 14 V26 M216 14 V26" />
          <path d="M24 20 H216" />
          <path d="M24 20 L34 17 M24 20 L34 23 M216 20 L206 17 M216 20 L206 23" strokeLinecap="round" />
          {/* Стена с проёмом */}
          <path d="M24 44 H96 M128 44 H216 V80 H24 V44" strokeWidth="2.5" strokeLinecap="square" />
          {/* Дверное полотно и дуга */}
          <path d="M96 44 V76" />
          <path d="M96 76 A32 32 0 0 0 128 44" strokeDasharray="4 4" />
          {/* Осевая линия */}
          <path d="M120 88 H192" strokeDasharray="10 4 2 4" stroke={soft} />
        </g>
      </svg>
    );
  }

  // room: линейный интерьер — диван и торшер, отсылка к 3D-сцене
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <g stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Диван */}
        <path d="M96 58 V46 a6 6 0 0 1 6-6 h44 a6 6 0 0 1 6 6 v12" />
        <path d="M90 58 h68 a4 4 0 0 1 4 4 v10 H86 V62 a4 4 0 0 1 4-4 Z" />
        <path d="M92 72 V80 M156 72 V80" />
        <path d="M124 44 V56" strokeWidth="1.5" opacity="0.6" />
        {/* Торшер */}
        <path d="M196 80 V34" />
        <path d="M188 34 L192 20 H200 L204 34 Z" />
        <path d="M186 80 H206" />
        {/* Линия пола */}
        <path d="M60 80 H180" opacity="0.5" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
