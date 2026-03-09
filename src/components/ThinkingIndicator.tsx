import React from 'react';
import { motion } from 'framer-motion';

interface ThinkingIndicatorProps {
  label: string;
}

const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({ label }) => {
  return (
    <div className="flex items-center gap-2 py-2 relative">
      <motion.div
        className="size-2 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--thinking-color)/0.4)]"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="text-sm font-sans text-accent font-medium">
        {label}...
      </span>
    </div>
  );
};

export default ThinkingIndicator;
