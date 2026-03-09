import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Zap, Layers, Settings, Cpu, Palette, ShieldCheck, Rocket,
  Folder, LayoutDashboard, Code, Mail, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AGENT_LOGO } from '@/lib/constants';
import ThinkingIndicator from '@/components/ThinkingIndicator';
import WorkflowContainer, { type WorkflowStep } from '@/components/WorkflowContainer';

interface Message {
  id: string;
  type: 'user' | 'agent';
  timestamp: string;
  content: string;
  workflow?: WorkflowStep[];
  thinkingState?: 'thinking' | 'planning' | 'reviewing' | null;
  thinkingLabel?: string;
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1', type: 'user', timestamp: '10:04 AM',
      content: 'Build a scientific calculator web app.'
    },
    {
      id: '2', type: 'agent', timestamp: '10:05 AM',
      content: 'Initializing project for a scientific calculator web app...',
      workflow: [
        { id: 'w1', title: 'Project Initialization', description: 'Setting up directory and base styles', status: 'completed', icon: <Folder size={16} /> },
        { id: 'w2', title: 'UI Component Architecture', description: 'Designing display and button layout', status: 'completed', icon: <LayoutDashboard size={16} /> },
        { id: 'w3', title: 'Logic Implementation', description: 'Writing JavaScript for arithmetic operations', status: 'active', icon: <Code size={16} /> }
      ]
    },
    {
      id: '3', type: 'agent', timestamp: '10:06 AM',
      content: 'The base structure, UI layout, and core arithmetic logic are complete. Would you like me to add advanced scientific functions like trigonometry and logarithms?'
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendCommand = async () => {
    if (!inputValue.trim() || isProcessing) return;
    setIsProcessing(true);
    const userMsgId = Date.now().toString();
    const newUserMessage: Message = {
      id: userMsgId, type: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: inputValue
    };
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');

    const agentMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: agentMsgId, type: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: '', thinkingState: 'thinking'
    }]);

    await new Promise(r => setTimeout(r, 2000));
    setMessages(prev => prev.map(msg => msg.id === agentMsgId ? { ...msg, thinkingState: 'planning', content: 'Formulating strategic plan...' } : msg));
    await new Promise(r => setTimeout(r, 1500));
    setMessages(prev => prev.map(msg => msg.id === agentMsgId ? { ...msg, thinkingState: 'reviewing', content: 'Reviewing architectural constraints...' } : msg));
    await new Promise(r => setTimeout(r, 1500));

    const workflowSteps: WorkflowStep[] = [
      { id: 's1', title: 'Requirement Gathering', description: 'Extracting key objectives from prompt', status: 'active', icon: <Search size={16} /> },
      { id: 's2', title: 'Strategic Analysis', description: 'Evaluating algorithmic complexity', status: 'pending', icon: <Zap size={16} /> },
      { id: 's3', title: 'Architecture Design', description: 'Mapping component relationships', status: 'pending', icon: <Layers size={16} /> },
      { id: 's4', title: 'Environment Setup', description: 'Configuring runtime dependencies', status: 'pending', icon: <Settings size={16} /> },
      { id: 's5', title: 'Core Logic Development', description: 'Implementing backend processing', status: 'pending', icon: <Cpu size={16} /> },
      { id: 's6', title: 'UI/UX Implementation', description: 'Crafting responsive interface', status: 'pending', icon: <Palette size={16} /> },
      { id: 's7', title: 'Quality Assurance', description: 'Running automated test suites', status: 'pending', icon: <ShieldCheck size={16} /> },
      { id: 's8', title: 'Deployment & Verification', description: 'Pushing to production environment', status: 'pending', icon: <Rocket size={16} /> }
    ];

    setMessages(prev => prev.map(msg => msg.id === agentMsgId ? {
      ...msg, thinkingState: null,
      content: `Analyzing request: "${newUserMessage.content}"...`,
      workflow: [...workflowSteps]
    } : msg));

    for (let i = 0; i < workflowSteps.length; i++) {
      await new Promise(r => setTimeout(r, 1500));

      if (i === 4) {
        setMessages(prev => prev.map(msg => msg.id === agentMsgId ? {
          ...msg, thinkingState: 'thinking', thinkingLabel: 'Solving Problem',
          content: 'Critical Error: Syntax mismatch detected. Initiating automated troubleshooting...'
        } : msg));
        await new Promise(r => setTimeout(r, 3000));
        setMessages(prev => prev.map(msg => msg.id === agentMsgId ? {
          ...msg, thinkingState: 'reviewing', thinkingLabel: 'Verifying Fix',
          content: 'Problem identified: Incorrect import path. Applying patch...'
        } : msg));
        await new Promise(r => setTimeout(r, 2000));
        setMessages(prev => prev.map(msg => msg.id === agentMsgId ? {
          ...msg, thinkingState: null, thinkingLabel: undefined,
          content: `Analyzing request: "${newUserMessage.content}"... (Troubleshooting complete)`
        } : msg));
      }

      setMessages(prev => prev.map(msg => {
        if (msg.id === agentMsgId && msg.workflow) {
          const updatedWorkflow = msg.workflow.map((step, idx) => {
            if (idx === i) return { ...step, status: 'completed' as const };
            if (idx === i + 1) return { ...step, status: 'active' as const };
            return step;
          });
          return { ...msg, workflow: updatedWorkflow };
        }
        return msg;
      }));
    }

    await new Promise(r => setTimeout(r, 800));
    setMessages(prev => [...prev, {
      id: (Date.now() + 2).toString(), type: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: 'Task execution completed successfully. The module is now fully operational and ready for use.'
    }]);
    setIsProcessing(false);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-background text-foreground overflow-hidden" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <main ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 flex flex-col items-center w-full scroll-smooth">
        <div className="max-w-7xl w-full flex flex-col gap-6 pb-24">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 relative"
              >
                {/* Avatar */}
                <div className="w-8 shrink-0 flex justify-end z-10">
                  {msg.type === 'user' ? (
                    <div className="size-6 bg-muted border border-foreground/10 rounded-full overflow-hidden mt-1">
                      <img src="https://picsum.photos/seed/user-msg/100/100" alt="User" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    </div>
                  ) : (
                    <div className="size-6 bg-background border border-primary/50 rounded-full flex items-center justify-center mt-1 overflow-hidden shadow-[0_0_10px_hsl(var(--primary)/0.2)]">
                      <img src={AGENT_LOGO} alt="Agent" className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1 pt-0.5 w-full relative">
                  {msg.type === 'user' ? (
                    <div className="bg-muted px-4 py-2.5 rounded-2xl rounded-tl-none inline-block max-w-2xl border border-foreground/5 shadow-sm">
                      <p className="text-sm leading-relaxed text-foreground/90 font-sans">{msg.content}</p>
                    </div>
                  ) : (
                    <>
                      {msg.content && (
                        <div className="bg-muted/40 px-4 py-2.5 rounded-2xl rounded-tl-none inline-block max-w-2xl border border-foreground/5 shadow-sm mb-2">
                          <p className="text-sm leading-relaxed text-foreground/80 font-sans font-light">{msg.content}</p>
                        </div>
                      )}
                      {msg.thinkingState && (
                        <div className="pl-8 relative">
                          {msg.content && (
                            <div className="absolute -left-2 -top-6 w-8 h-10 border-l-2 border-b-2 border-dashed border-foreground/25 rounded-bl-2xl pointer-events-none" />
                          )}
                          <ThinkingIndicator label={
                            msg.thinkingLabel || (
                              msg.thinkingState === 'thinking' ? 'Thinking' :
                              msg.thinkingState === 'planning' ? 'Planning' : 'Reviewing'
                            )
                          } />
                        </div>
                      )}
                      <div className={msg.thinkingState ? 'pl-8' : ''}>
                        {msg.workflow && <WorkflowContainer steps={msg.workflow} />}
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Input */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background via-background/90 to-transparent pt-32 pb-6 px-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex flex-col gap-4 pointer-events-auto">
          <div className="flex items-center gap-4 bg-background border-2 border-primary px-4 py-2 shadow-[0_0_15px_hsl(var(--primary)/0.2)]">
            <button className="text-secondary hover:text-primary transition-colors">
              <Mail size={18} />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendCommand()}
              placeholder={isProcessing ? "AGENT PROCESSING..." : "TYPE COMMAND..."}
              disabled={isProcessing}
              className="flex-1 bg-transparent border-none focus:ring-0 text-foreground placeholder:text-secondary font-mono text-[10px] tracking-widest outline-none disabled:opacity-50"
            />
            <button
              onClick={handleSendCommand}
              disabled={isProcessing}
              className="size-8 bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/80 transition-colors border-2 border-background disabled:bg-secondary disabled:cursor-not-allowed"
            >
              <FileText size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
