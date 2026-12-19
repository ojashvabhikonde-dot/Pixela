import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ViewfinderCardProps {
  children: ReactNode;
  className?: string;
  showGridOnHover?: boolean;
  delay?: number;
}

export default function ViewfinderCard({
  children,
  className = '',
  showGridOnHover = false,
  delay = 0,
}: ViewfinderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#151513] border border-[#f2efe9]/12 ${className}`}
    >
      {children}

      {/* Viewfinder corner reticles that lock inward on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#f2efe9]/40 transition-all duration-300 group-hover:top-3.5 group-hover:left-3.5 group-hover:border-[#e08a2b]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#f2efe9]/40 transition-all duration-300 group-hover:top-3.5 group-hover:right-3.5 group-hover:border-[#e08a2b]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#f2efe9]/40 transition-all duration-300 group-hover:bottom-3.5 group-hover:left-3.5 group-hover:border-[#e08a2b]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#f2efe9]/40 transition-all duration-300 group-hover:bottom-3.5 group-hover:right-3.5 group-hover:border-[#e08a2b]"
      />

      {showGridOnHover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rule-of-thirds opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
    </motion.div>
  );
}
