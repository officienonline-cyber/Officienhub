import { useRef, type KeyboardEvent } from 'react';
import { planGroups, type PlanGroup } from '../../content';
import { cn } from '../../lib/cn';
import { StretchPill } from '../ui';

export interface PlanToggleProps {
  value: PlanGroup;
  onChange: (group: PlanGroup) => void;
  panelId: string;
}

export function PlanToggle({ value, onChange, panelId }: PlanToggleProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = planGroups.findIndex((group) => group.id === value);

  const handleKeyDown = (event: KeyboardEvent) => {
    const last = planGroups.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;

    event.preventDefault();
    onChange(planGroups[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Plan type"
      onKeyDown={handleKeyDown}
      className="relative grid w-full grid-cols-2 rounded-full bg-charcoal/10 p-1 sm:w-[27rem]"
    >
      <StretchPill target={value} className="inset-y-1 bg-charcoal" />
      {planGroups.map((group, index) => {
        const active = group.id === value;
        return (
          <button
            key={group.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            data-pill={group.id}
            role="tab"
            id={`plan-tab-${group.id}`}
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(group.id)}
            className={cn(
              'relative min-h-12 cursor-pointer rounded-full px-1 font-display text-sm font-semibold transition-colors duration-200 focus-visible:outline-charcoal sm:text-base',
              active ? 'text-offwhite' : 'text-charcoal'
            )}
          >
            {group.label}
          </button>
        );
      })}
    </div>
  );
}
