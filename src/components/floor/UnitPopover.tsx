import { useLayoutEffect, useRef, type RefObject } from 'react';
import type { Unit } from '../../data/floors';
import UnitCard from './UnitCard';

interface UnitPopoverProps {
  anchorRef: RefObject<HTMLDivElement | null>;
  unit: Unit;
  floorId: string;
  onMouseEnter: (unit: Unit) => void;
  onMouseLeave: () => void;
  onOpenConsultation: (e: React.MouseEvent, unitId: string, unitIdentifier?: string) => void;
  onNavigate: (path: string) => void;
  openDirection?: 'up' | 'down';
}

const UnitPopover = ({
  anchorRef,
  unit,
  floorId,
  onMouseEnter,
  onMouseLeave,
  onOpenConsultation,
  onNavigate,
  openDirection = 'up'
}: UnitPopoverProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    const layer = panel?.parentElement;
    if (!anchor || !panel || !layer) return;

    const positionPanel = () => {
      const { width, height } = panel.getBoundingClientRect();
      if (!width || !height) return;

      const bounds = layer.getBoundingClientRect();
      const pin = anchor.getBoundingClientRect();
      const inset = 12;
      const gap = 8;
      const center = pin.left + pin.width / 2 - bounds.left;
      const above = pin.top - bounds.top - inset;
      const below = bounds.bottom - pin.bottom - inset;
      const preferredSpace = openDirection === 'down' ? below : above;
      const otherSpace = openDirection === 'down' ? above : below;
      const side = preferredSpace < height + gap && otherSpace > preferredSpace
        ? (openDirection === 'down' ? 'up' : 'down')
        : openDirection;

      const left = Math.max(inset, Math.min(center - width / 2, bounds.width - width - inset));
      const preferredTop = side === 'down'
        ? pin.bottom - bounds.top + gap
        : pin.top - bounds.top - gap - height;
      const top = Math.max(inset, Math.min(preferredTop, bounds.height - height - inset));

      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      panel.style.setProperty('--popover-arrow', `${Math.max(inset, Math.min(center - left, width - inset))}px`);
      panel.dataset.side = side;
      panel.style.visibility = 'visible';
    };

    positionPanel();
    const observer = new ResizeObserver(positionPanel);
    observer.observe(layer);
    observer.observe(panel);
    const map = anchor.parentElement;
    map?.addEventListener('transitionend', positionPanel);
    return () => {
      observer.disconnect();
      map?.removeEventListener('transitionend', positionPanel);
    };
  }, [anchorRef, openDirection, unit.id]);

  return (
    <div
      ref={panelRef}
      className="group pointer-events-auto invisible absolute w-72 cursor-auto before:absolute before:inset-x-0 before:h-2 data-[side=up]:before:top-full data-[side=down]:before:bottom-full"
      onMouseEnter={() => onMouseEnter(unit)}
      onMouseLeave={onMouseLeave}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[var(--popover-arrow)] size-3 -translate-x-1/2 rotate-45 bg-white group-data-[side=up]:-bottom-1.5 group-data-[side=down]:-top-1.5"
      />
      <div className="relative overflow-hidden rounded-xl shadow-2xl">
        <UnitCard
          unit={unit}
          floorId={floorId}
          onOpenConsultation={onOpenConsultation}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
};

export default UnitPopover;
