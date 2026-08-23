"use client";

/**
 * Настенный выключатель в духе 3D-натюрморта сайта: травертиновая рамка
 * с фаской, клавиша наклоняется при переключении (CSS perspective),
 * ночью загорается терракотовый индикатор. Контролируемый: состояние
 * приходит сверху, клик отдаётся наружу. Вся механика — в globals.css
 * (.wswitch*), состояние переключается атрибутом data-night.
 */
export default function SwitchToggle({
  night,
  onToggle,
}: {
  night: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={night}
      aria-label="Переключить день и ночь"
      data-night={night}
      onClick={onToggle}
      className="wswitch"
    >
      <span className="wswitch-plate" aria-hidden="true">
        <span className="wswitch-key">
          <span className="wswitch-led" />
        </span>
      </span>
    </button>
  );
}
