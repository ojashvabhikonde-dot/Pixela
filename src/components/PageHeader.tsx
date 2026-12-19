import { motion } from 'framer-motion';

interface PageHeaderProps {
  index: string;
  tag: string;
  title: string;
  italicAccent?: string;
  description: string;
  metaRight?: string;
}

export default function PageHeader({
  index,
  tag,
  title,
  italicAccent,
  description,
  metaRight,
}: PageHeaderProps) {
  return (
    <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 border-b border-[#f2efe9]/12 bg-[#0d0d0c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-exif text-xs uppercase tracking-[0.2em] text-[#a39e93]">
            <span className="inline-flex items-center gap-2.5">
              <span className="text-[#e08a2b]">{index}</span>
              <span>//</span>
              <span>{tag}</span>
            </span>
            {metaRight && (
              <span className="border border-[#f2efe9]/15 px-3 py-1 text-[#d8d2c5]">
                {metaRight}
              </span>
            )}
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.92] tracking-tight text-[#f2efe9] uppercase">
            {title}{' '}
            {italicAccent && (
              <span className="font-serif-editorial italic font-normal lowercase text-[#e08a2b] tracking-normal">
                {italicAccent}
              </span>
            )}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-[#a39e93] leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
