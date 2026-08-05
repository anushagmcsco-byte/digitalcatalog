import React from 'react';

interface HotkeyBadgeProps {
  hotkey: string;
  active?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const HotkeyBadge: React.FC<HotkeyBadgeProps> = ({
  hotkey,
  active = false,
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-2.5 py-1 text-sm font-semibold'
  };

  return (
    <kbd
      className={`inline-flex items-center justify-center font-mono rounded border transition-all shadow-xs uppercase select-none ${
        sizeClasses[size]
      } ${
        active
          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-sm scale-105'
          : 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
      } ${className}`}
    >
      Press {hotkey}
    </kbd>
  );
};
