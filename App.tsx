import React, { useState } from 'react';
import { UserRole } from './types';
import Sidebar from './components/Sidebar';
import LandingPage from './dashboards/LandingPage';
import FranchiseeDashboard from './dashboards/FranchiseeDashboard';
import Logo from './components/Logo';
import AIChatOverlay from './components/AIChatOverlay';
import LiveVoiceAssistant from './components/LiveVoiceAssistant';
import DashboardHeader from './components/DashboardHeader';
import { ArrowRight, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.PUBLIC);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === UserRole.PUBLIC) {
      setActiveTab('register');
    } else {
      setActiveTab('dashboard');
    }
  };

  const toggleChat = () => setIsChatOpen(prev => !prev);
  const toggleVoice = () => setIsVoiceActive(prev => !prev);

  if (role === UserRole.PUBLIC) {
    return (
      <div className="relative">
        <AIChatOverlay isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        <LiveVoiceAssistant isActive={isVoiceActive} onClose={() => setIsVoiceActive(false)} />
        
        <LandingPage 
          onRoleChange={handleRoleChange}
          onToggleChat={toggleChat} 
          onToggleVoice={toggleVoice} 
          isVoiceActive={isVoiceActive} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex overflow-hidden">
      <AIChatOverlay isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <LiveVoiceAssistant isActive={isVoiceActive} onClose={() => setIsVoiceActive(false)} />

      <Sidebar 
        role={role} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onRoleChange={handleRoleChange} 
        isVisible={isSidebarVisible}
        onToggle={() => setIsSidebarVisible(!isSidebarVisible)}
        onToggleChat={toggleChat}
        onToggleVoice={toggleVoice}
        isVoiceActive={isVoiceActive}
      />
      
      <div className={`flex-1 transition-all duration-300 ease-in-out flex flex-col ${isSidebarVisible ? 'ml-64' : 'ml-0'}`}>
        {!isSidebarVisible && (
          <button 
            onClick={() => setIsSidebarVisible(true)}
            className="fixed top-8 left-6 z-[110] flex items-center gap-2 p-2 pr-4 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl hover:bg-white/5 hover:scale-105 transition-all active:scale-95 group amber-glow"
            title="Show Sidebar"
          >
            <Logo 
              size={40} 
              onClick={toggleChat} 
              onDoubleAction={toggleVoice} 
              isLive={isVoiceActive} 
            />
            <ChevronRight size={20} className="text-slate-500 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
          </button>
        )}

        {role === UserRole.FRANCHISEE && (
          <FranchiseeDashboard 
            isSidebarVisible={isSidebarVisible} 
            onRoleChange={handleRoleChange} 
            onToggleChat={toggleChat} 
            onToggleVoice={toggleVoice} 
            isVoiceActive={isVoiceActive} 
          />
        )}
        
        {role !== UserRole.PUBLIC && role !== UserRole.FRANCHISEE && (
          <PlaceholderView 
            role={role}
            title={`${role} Terminal`} 
            onRoleChange={handleRoleChange} 
            onToggleChat={toggleChat} 
            onToggleVoice={toggleVoice} 
            isVoiceActive={isVoiceActive} 
          />
        )}
      </div>
    </div>
  );
};

const PlaceholderView = ({ title, role, onRoleChange, onToggleChat, onToggleVoice, isVoiceActive }: { title: string, role: UserRole, onRoleChange: (role: UserRole) => void, onToggleChat: () => void, onToggleVoice: () => void, isVoiceActive: boolean }) => (
  <div className="flex flex-col min-h-screen">
    <DashboardHeader 
      title={title}
      role={role}
      onRoleChange={onRoleChange}
      onToggleChat={onToggleChat}
      onToggleVoice={onToggleVoice}
      isVoiceActive={isVoiceActive}
    />
    <div className="p-8 flex items-center justify-center flex-1">
      <div className="text-center flex flex-col items-center max-w-lg">
        <div className="w-24 h-24 mb-8 bg-amber-500/10 rounded-3xl flex items-center justify-center border border-amber-500/20 shadow-2xl shadow-amber-500/5">
          <Logo size={64} isLive={isVoiceActive} />
        </div>
        <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-white">{title}</h2>
        <div className="mb-6 leading-none flex flex-col items-center">
          <span className="text-5xl font-normal lowercase text-white">arm</span>
          <span className="text-[12px] uppercase tracking-[0.6em] font-light text-slate-500 pl-[0.6em]">COFFEE</span>
        </div>
        <p className="text-slate-500 text-lg leading-relaxed font-medium">
          The <span className="text-amber-500 font-bold">{role}</span> ecosystem module is currently undergoing neural calibration. 
          Real-time telemetry and management controls will be active shortly.
        </p>
        <div className="mt-10 flex justify-center gap-2">
           <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
           <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
           <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  </div>
);

export default App;