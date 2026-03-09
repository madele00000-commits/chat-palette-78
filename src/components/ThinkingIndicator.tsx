import React from 'react';
import { motion } from 'framer-motion';

interface ThinkingIndicatorProps {
  label: string;
}

const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({ label }) => {
  return (
    <div className="flex items-center gap-3 py-2 relative">
      <div className="relative size-8 flex items-center justify-center">
        {/* Outer glass sphere */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(100,140,255,0.08), rgba(0,0,0,0.3))',
            boxShadow: '0 0 15px rgba(100,140,255,0.15), inset 0 0 10px rgba(100,140,255,0.05)',
            border: '1px solid rgba(100,140,255,0.1)',
          }}
        />

        {/* Blue blob */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 14,
            height: 14,
            background: 'radial-gradient(circle at 40% 35%, #60cfff, #4070ff, #6030dd)',
            filter: 'blur(2px)',
            mixBlendMode: 'screen',
          }}
          animate={{
            x: [0, 5, 2, -5, -2, 0],
            y: [-3, 2, 5, 0, -5, -3],
            scale: [1, 1.15, 0.9, 1.1, 0.95, 1],
            rotate: [0, 60, 120, 180, 270, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Orange blob */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 12,
            height: 12,
            background: 'radial-gradient(circle at 60% 40%, #ffb347, #ff6a00, #ff4500)',
            filter: 'blur(2px)',
            mixBlendMode: 'screen',
          }}
          animate={{
            x: [4, -3, -5, 3, 5, 4],
            y: [2, -4, 3, 5, -2, 2],
            scale: [0.9, 1.1, 1, 1.2, 0.85, 0.9],
            rotate: [0, -70, -140, -210, -290, -360],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Purple blob */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 11,
            height: 11,
            background: 'radial-gradient(circle at 50% 50%, #c850ff, #7030cc, #4020aa)',
            filter: 'blur(2px)',
            mixBlendMode: 'screen',
          }}
          animate={{
            x: [-4, 2, 5, -2, -5, -4],
            y: [4, 5, -3, -5, 2, 4],
            scale: [1.05, 0.85, 1.15, 0.95, 1.1, 1.05],
            rotate: [0, 90, 180, 270, 330, 360],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Glow overlay */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(100,180,255,0.1) 0%, transparent 70%)',
          }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Wavy blue gradient text */}
      <motion.span
        className="text-sm font-medium relative overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #60cfff, #4070ff, #8050ee, #60cfff)',
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {label}...
      </motion.span>
    </div>
  );
};

export default ThinkingIndicator;
