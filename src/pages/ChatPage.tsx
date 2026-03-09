import React, { useState, useEffect, useRef } from 'react';
import {
  Search, Zap, Layers, Settings, Cpu, Palette, ShieldCheck, Rocket,
  Folder, LayoutDashboard, Code, Send, Paperclip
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
        { id: 'w1', title: 'Project Initialization', description: 'Setting up directory and base styles', status: 'completed', icon: <Folder size={15} /> },
        { id: 'w2', title: 'UI Component Architecture', description: 'Designing display and button layout', status: 'completed', icon: <LayoutDashboard size={15} /> },
        { id: 'w3', title: 'Logic Implementation', description: 'Writing JavaScript for arithmetic operations', status: 'active', icon: <Code size={15} /> }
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
      { id: 's1', title: 'Requirement Gathering', description: 'Extracting key objectives from prompt', status: 'active', icon: <Search size={15} /> },
      { id: 's2', title: 'Strategic Analysis', description: 'Evaluating algorithmic complexity', status: 'pending', icon: <Zap size={15} /> },
      { id: 's3', title: 'Architecture Design', description: 'Mapping component relationships', status: 'pending', icon: <Layers size={15} /> },
      { id: 's4', title: 'Environment Setup', description: 'Configuring runtime dependencies', status: 'pending', icon: <Settings size={15} /> },
      { id: 's5', title: 'Core Logic Development', description: 'Implementing backend processing', status: 'pending', icon: <Cpu size={15} /> },
      { id: 's6', title: 'UI/UX Implementation', description: 'Crafting responsive interface', status: 'pending', icon: <Palette size={15} /> },
      { id: 's7', title: 'Quality Assurance', description: 'Running automated test suites', status: 'pending', icon: <ShieldCheck size={15} /> },
      { id: 's8', title: 'Deployment & Verification', description: 'Pushing to production environment', status: 'pending', icon: <Rocket size={15} /> }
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
    <div className="flex flex-col h-screen w-full bg-background text-foreground overflow-hidden">
      <main ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 flex flex-col items-center w-full scroll-smooth">
        <div className="max-w-3xl w-full flex flex-col gap-5 pb-32">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex gap-3 relative"
              >
                {/* Avatar */}
                <div className="w-7 shrink-0 flex justify-center pt-1">
                  {msg.type === 'user' ? (
                    <div className="size-7 bg-muted rounded-full overflow-hidden ring-1 ring-foreground/5">
                      <img src="https://picsum.photos/seed/user-msg/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ) : (
                    <div className="size-7 bg-card rounded-full flex items-center justify-center overflow-hidden ring-1 ring-primary/20 shadow-[0_0_12px_hsl(var(--primary)/0.15)]">
                      <img src={AGENT_LOGO} alt="Agent" className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1 pt-0.5 flex-1 min-w-0">
                  {msg.type === 'user' ? (
                    <div className="bg-card/80 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-tl-sm inline-block max-w-xl border border-border/50">
                      <p className="text-[13.5px] leading-relaxed text-foreground/90">{msg.content}</p>
                    </div>
                  ) : (
                    <>
                      {msg.content && (
                        <div className="bg-card/40 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-tl-sm inline-block max-w-xl border border-border/30 mb-1.5">
                          <p className="text-[13.5px] leading-relaxed text-foreground/75">{msg.content}</p>
                        </div>
                      )}
                      {msg.thinkingState && (
                        <div className="pl-6 relative">
                          {msg.content && (
                            <div className="absolute left-0 -top-4 w-6 h-8 border-l border-b border-dashed border-foreground/15 rounded-bl-xl pointer-events-none" />
                          )}
                          <ThinkingIndicator label={
                            msg.thinkingLabel || (
                              msg.thinkingState === 'thinking' ? 'Thinking' :
                              msg.thinkingState === 'planning' ? 'Planning' : 'Reviewing'
                            )
                          } />
                        </div>
                      )}
                      <div className={msg.thinkingState ? 'pl-6' : ''}>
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
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background via-background/95 to-transparent pt-20 pb-5 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
          <div className="flex items-center gap-3 bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl px-4 py-2.5 shadow-lg shadow-background/50 transition-all focus-within:border-primary/40 focus-within:shadow-[0_0_20px_hsl(var(--primary)/0.1)]">
            <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-muted/50">
              <Paperclip size={18} />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendCommand()}
              placeholder={isProcessing ? "Processing..." : "Type your message..."}
              disabled={isProcessing}
              className="flex-1 bg-transparent border-none focus:ring-0 text-foreground placeholder:text-muted-foreground text-sm tracking-normal outline-none disabled:opacity-50"
            />
            <button
              onClick={handleSendCommand}
              disabled={isProcessing}
              className="size-8 bg-primary text-primary-foreground flex items-center justify-center rounded-xl hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
