interface KineticMarqueeProps {
  variant?: 'darkroom' | 'prism';
}

const ITEMS = [
  'PIXELA PHOTOGRAPHY CLUB',
  'BEHIND THE GLASS',
  'SHUTTER STORIES 2026',
  'MANUABHAN TEKRI PHOTOWALK',
  'ITH BHOPAL HERITAGE',
  'OGI BHOPAL',
  '44 ACTIVE CREW',
  '12K+ SHOTS',
];

export default function KineticMarquee({ variant = 'prism' }: KineticMarqueeProps) {
  const isPrism = variant === 'prism';

  return (
    <div
      className={`overflow-hidden border-y select-none ${
        isPrism
          ? 'bg-[#0b0b10] border-white/10 py-3.5'
          : 'bg-[#151513] border-[#f2efe9]/12 py-3'
      }`}
    >
      <div className="flex w-max animate-reel gap-8 items-center">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span
              className={`font-mono-exif text-xs uppercase tracking-[0.22em] ${
                isPrism
                  ? idx % 2 === 0
                    ? 'text-indigo-300'
                    : 'text-zinc-300'
                  : idx % 2 === 0
                  ? 'text-[#e08a2b]'
                  : 'text-[#d8d2c5]'
              }`}
            >
              {item}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPrism ? 'bg-rose-400' : 'bg-[#e08a2b]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
