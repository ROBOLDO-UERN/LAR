import React, { useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  Contrast,
  Sparkles,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  Eye,
  Link2,
  AlignJustify,
} from 'lucide-react';
import { Language, UI_TEXT, tr } from '../data/larData';

export interface A11ySettings {
  fontScale: number;
  highContrast: boolean;
  reduceMotion: boolean;
  readingRuler: boolean;
  grayscale: boolean;
  highlightLinks: boolean;
  wideSpacing: boolean;
}

interface AccessibilityMenuProps {
  lang: Language;
  settings: A11ySettings;
  onChangeFontScale: (fn: (prev: number) => number) => void;
  onToggle: (key: Exclude<keyof A11ySettings, 'fontScale'>) => void;
  onResetAll: () => void;
}

export const AccessibilityMenu: React.FC<AccessibilityMenuProps> = ({
  lang,
  settings,
  onChangeFontScale,
  onToggle,
  onResetAll,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const hasActive =
    settings.fontScale !== 100 ||
    settings.highContrast ||
    settings.reduceMotion ||
    settings.readingRuler ||
    settings.grayscale ||
    settings.highlightLinks ||
    settings.wideSpacing;

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggles: {
    key: Exclude<keyof A11ySettings, 'fontScale'>;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: 'readingRuler',
      label: tr(UI_TEXT.a11yReadingRuler, lang),
      icon: <Ruler className="w-4 h-4" />,
    },
    {
      key: 'highContrast',
      label: tr(UI_TEXT.a11yHighContrast, lang),
      icon: <Contrast className="w-4 h-4" />,
    },
    {
      key: 'grayscale',
      label: tr(UI_TEXT.a11yGrayscale, lang),
      icon: <Eye className="w-4 h-4" />,
    },
    {
      key: 'highlightLinks',
      label: tr(UI_TEXT.a11yHighlightLinks, lang),
      icon: <Link2 className="w-4 h-4" />,
    },
    {
      key: 'wideSpacing',
      label: tr(UI_TEXT.a11yWideSpacing, lang),
      icon: <AlignJustify className="w-4 h-4" />,
    },
    {
      key: 'reduceMotion',
      label: tr(UI_TEXT.a11yReduceMotion, lang),
      icon: <Sparkles className="w-4 h-4" />,
    },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={tr(UI_TEXT.a11yLabel, lang)}
        title={tr(UI_TEXT.a11yLabel, lang)}
        className={`inline-flex items-center justify-center p-2 rounded-lg border transition-colors cursor-pointer ${
          open || hasActive
            ? 'border-[#153885] bg-blue-50 text-[#153885]'
            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
        }`}
      >
        <Accessibility className="w-4 h-4" />
      </button>

      {open && (
        <div
          role="region"
          aria-label={tr(UI_TEXT.a11yLabel, lang)}
          className="absolute end-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-50 space-y-3.5 text-slate-800"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#153885]">
              {tr(UI_TEXT.a11yLabel, lang)}
            </span>
            <span className="text-[11px] font-semibold text-slate-400">
              {settings.fontScale}%
            </span>
          </div>

          {/* Font Size Controls */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-slate-600">
              {tr(UI_TEXT.a11yFontSize, lang)}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => onChangeFontScale((s) => Math.max(90, s - 10))}
                aria-label="A-"
                className="flex items-center justify-center gap-1 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
                <span>A-</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeFontScale(() => 100)}
                aria-label="Reset font size"
                className="flex items-center justify-center gap-1 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>A</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeFontScale((s) => Math.min(130, s + 10))}
                aria-label="A+"
                className="flex items-center justify-center gap-1 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>A+</span>
              </button>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-1.5">
            {toggles.map((item) => {
              const active = settings[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onToggle(item.key)}
                  aria-pressed={active}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#153885] text-white border-[#153885]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[10px] opacity-80">{active ? 'ON' : 'OFF'}</span>
                </button>
              );
            })}
          </div>

          {/* Reset All */}
          {hasActive && (
            <button
              type="button"
              onClick={onResetAll}
              className="w-full py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#153885] transition-colors cursor-pointer"
            >
              {tr(UI_TEXT.a11yResetAll, lang)}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
