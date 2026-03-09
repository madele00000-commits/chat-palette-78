import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'pending';
  icon: React.ReactNode;
}

interface WorkflowContainerProps {
  steps?: WorkflowStep[];
}

const WorkflowContainer: React.FC<WorkflowContainerProps> = ({ steps = [] }) => {
  if (!steps || steps.length === 0) return null;
  
  const activeIdx = steps.findIndex(s => s.status === 'active');
  const currentIdx = activeIdx === -1 ? steps.findIndex(s => s.status === 'pending') : activeIdx;
  const displayIdx = currentIdx === -1 ? steps.length - 1 : currentIdx;
  const startIndex = Math.max(0, Math.min(displayIdx - 1, steps.length - 3));

  return (
    <div className="mt-1 ml-4 pl-2 relative h-[144px] overflow-hidden group">
      <AnimatePresence>
        {startIndex > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-background via-background/80 to-transparent z-10 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <motion.div
        className="pl-4 relative flex flex-col gap-0"
        animate={{ y: -startIndex * 48 }}
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
      >
        <div
          className="absolute left-0 top-[17px] w-[2px] bg-secondary/30"
          style={{ height: `${Math.max(0, (steps.length - 1) * 48)}px` }}
        />
        {steps.map((step) => (
          <div key={step.id} className="h-[48px] flex flex-col pt-2.5 relative">
            <div className="absolute -left-[20.5px] top-[11px] bg-background p-1">
              <div className={`size-1 border transition-colors duration-500 ${
                step.status === 'completed' ? 'bg-secondary border-secondary' :
                step.status === 'active' ? 'bg-primary border-primary' :
                'bg-background border-secondary'
              }`} />
            </div>

            <div className="flex items-start gap-2">
              <div className={`shrink-0 mt-0.5 transition-colors duration-500 ${
                step.status === 'completed' ? 'text-secondary' :
                step.status === 'active' ? 'text-primary animate-pulse' :
                'text-secondary/50'
              }`}>
                {step.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-[10px] font-mono font-medium truncate transition-all duration-500 ${
                  step.status === 'completed' ? 'text-secondary line-through opacity-50' :
                  step.status === 'active' ? 'text-primary font-bold' :
                  'text-secondary/50'
                }`}>
                  {step.title}
                </span>
                <span className={`text-[9px] font-mono truncate transition-all duration-500 ${
                  step.status === 'completed' ? 'text-secondary line-through opacity-30' :
                  step.status === 'active' ? 'text-foreground' :
                  'text-secondary/20'
                }`}>
                  {step.description}
                </span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export type { WorkflowStep };
export default WorkflowContainer;
