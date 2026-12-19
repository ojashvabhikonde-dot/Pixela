import { Film, Sparkles } from 'lucide-react';
import { useUiTheme } from '../context/ThemeContext';

export default function ThemeToggleButton({ compact = false }: { compact?: boolean }) {
  const { uiMode, toggleUiMode } = useUiTheme();

  if (uiMode === 'prism') {
    return (
      <button
        type="button"
        onClick={toggleUiMode}
        title="Switch back to Darkroom UI & Theme"
        aria-label="Toggle UI and Theme"
        className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 text-white hover:border-indigo-400 px-3 py-1.5 text-[11px] font-medium tracking-wider transition-all cursor-pointer select-none"
      >
        <Film className="w-3.5 h-3.5 text-indigo-400" />
        <span>{compact ? 'Darkroom' : 'Darkroom UI'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleUiMode}
      title="Switch to Prism UI & Theme"
      aria-label="Toggle UI and Theme"
      className="inline-flex items-center gap-2 border border-[#e08a2b]/60 bg-[#151513] text-[#f2efe9] hover:bg-[#e08a2b] hover:text-[#0d0d0c] px-3 py-1.5 font-mono-exif text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer select-none"
    >
      <Sparkles className="w-3.5 h-3.5 text-[#e08a2b]" />
      <span>{compact ? 'Prism UI' : 'Switch to Prism UI'}</span>
    </button>
  );
}
