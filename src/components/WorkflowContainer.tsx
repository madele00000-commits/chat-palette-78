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
    <div className="mt-2 ml-3 pl-2 relative h-[140px] overflow-hidden">
      <AnimatePresence>
        {startIndex > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <motion.div
        className="pl-4 relative flex flex-col gap-0"
        animate={{ y: -startIndex * 46 }}
        transition={{ type: 'spring', stiffness: 150, damping: 22 }}
      >
        <div
          className="absolute left-0 top-[16px] w-px bg-border/60"
          style={{ height: `${Math.max(0, (steps.length - 1) * 46)}px` }}
        />
        {steps.map((step) => (
          <div key={step.id} className="h-[46px] flex flex-col pt-2 relative">
            <div className="absolute -left-[18px] top-[10px] bg-background p-0.5">
              <div className={`size-1.5 rounded-full transition-all duration-500 ${
                step.status === 'completed' ? 'bg-muted-foreground/60' :
                step.status === 'active' ? 'bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.5)]' :
                'bg-border'
              }`} />
            </div>

            <div className="flex items-start gap-2.5">
              <div className={`shrink-0 mt-0.5 transition-colors duration-500 ${
                step.status === 'completed' ? 'text-muted-foreground/50' :
                step.status === 'active' ? 'text-primary' :
                'text-muted-foreground/30'
              }`}>
                {step.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-xs font-medium truncate transition-all duration-500 ${
                  step.status === 'completed' ? 'text-muted-foreground/50 line-through' :
                  step.status === 'active' ? 'text-foreground/90' :
                  'text-muted-foreground/30'
                }`}>
                  {step.title}
                </span>
                <span className={`text-[11px] truncate transition-all duration-500 ${
                  step.status === 'completed' ? 'text-muted-foreground/30 line-through' :
                  step.status === 'active' ? 'text-muted-foreground' :
                  'text-muted-foreground/15'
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
