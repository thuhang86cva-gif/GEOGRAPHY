import React, { useState } from 'react';
import { SimulationContainer } from './components/SimulationContainer';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Globe, Wind, Info, Layers, History, 
  Map as MapIcon, GraduationCap, Award, 
  Zap, ChevronRight, Menu, BookOpen, Star 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HistoryModule } from './components/HistoryModule';
import { GeographyModule } from './components/GeographyModule';
import { LearningHub } from './components/LearningHub';

type Module = 'geology' | 'history' | 'geography' | 'learning';

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>('geology');
  const [mode, setMode] = useState<'earth' | 'atmosphere'>('earth');
  const [showLayers, setShowLayers] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(0.2);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Module themes and labels
  const themes = {
    geology: { color: 'var(--accent-geology)', label: 'Địa chất học', icon: <Globe className="w-4 h-4" /> },
    history: { color: 'var(--accent-history)', label: 'Lịch sử Việt Nam', icon: <History className="w-4 h-4" /> },
    geography: { color: 'var(--accent-geography)', label: 'Địa lý Việt Nam', icon: <MapIcon className="w-4 h-4" /> },
    learning: { color: 'var(--accent-education)', label: 'Học tập & Quiz', icon: <GraduationCap className="w-4 h-4" /> },
  };

  return (
    <div className="h-screen w-screen bg-[#020617] text-slate-100 font-sans selection:bg-sky-500/30 overflow-hidden relative">
      {/* Background Simulation / Scanline */}
      <div className="absolute inset-0 z-0">
        <SimulationContainer 
          mode={mode} 
          showLayers={showLayers} 
          rotationSpeed={rotationSpeed} 
        />
        <div className="scanline" />
      </div>

      {/* Main UI Overlay */}
      <div className="relative z-10 h-full w-full grid grid-cols-[auto_1fr_auto] grid-rows-[70px_1fr_90px]">
        
        {/* TOP HEADER */}
        <header className="col-start-1 col-end-4 row-start-1 flex items-center justify-between px-8 bg-gradient-to-b from-slate-950/95 via-slate-950/80 to-transparent border-b border-white/5">
          <div className="flex items-center gap-4">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="w-5 h-5 text-sky-400" />
            </motion.div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black tracking-tighter text-white flex items-center gap-2">
                VR GEO LAB <span className="text-[10px] bg-sky-500/20 text-sky-400 px-1.5 py-0.5 rounded border border-sky-500/30 font-bold uppercase tracking-widest leading-none">V2.1</span>
              </h1>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">Antigravity Education OS</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status Report</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Active Simulation</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400">
                  <Zap className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Neural Link</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* LEFT SIDEBAR: Module Selector */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="col-start-1 row-start-2 m-6 w-64 flex flex-col gap-4"
            >
              <div className="hud-panel p-4 flex flex-col gap-2">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2 px-2">Phân hệ học tập</div>
                {(Object.keys(themes) as Module[]).map((mod) => (
                  <Button 
                    key={mod}
                    variant="ghost" 
                    className={`justify-between gap-3 h-12 px-4 rounded-xl transition-all duration-300 group ${activeModule === mod ? 'bg-white/10 text-white border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]' : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'}`}
                    onClick={() => setActiveModule(mod)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-lg transition-colors ${activeModule === mod ? 'bg-sky-500/20 text-sky-400' : 'bg-white/5 text-slate-500 group-hover:text-slate-300'}`}>
                        {themes[mod].icon}
                      </div>
                      <span className={`text-xs font-bold ${activeModule === mod ? 'text-white' : 'text-slate-400'}`}>
                        {themes[mod].label}
                      </span>
                    </div>
                    {activeModule === mod && <ChevronRight className="w-3 h-3 text-sky-400" />}
                  </Button>
                ))}
              </div>

              {/* Geology Specific Controls */}
              <AnimatePresence mode="wait">
                {activeModule === 'geology' && (
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="hud-panel p-4 flex flex-col gap-2"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2 px-2">Tham số thạch quyển</div>
                    <Button 
                      variant="ghost" 
                      className={`justify-start gap-3 h-11 px-4 rounded-lg transition-all ${mode === 'earth' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                      onClick={() => setMode('earth')}
                    >
                      <Layers className="w-4 h-4" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">Thạch quyển</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      className={`justify-start gap-3 h-11 px-4 rounded-lg transition-all ${mode === 'atmosphere' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                      onClick={() => setMode('atmosphere')}
                    >
                      <Wind className="w-4 h-4" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">Khí quyển</span>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="mt-auto px-4 pb-2 border-t border-white/5 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 border border-white/20 shadow-lg" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider font-black">Học sinh lớp 12A1</span>
                    <span className="text-[9px] text-sky-400 font-mono tracking-tighter">LVL 12 | XP: 24,500</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* RIGHT PANEL: Module Content */}
        <aside className="col-start-3 row-start-2 m-6 w-80 flex flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeModule}
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="flex flex-col gap-4 h-full"
            >
              {activeModule === 'geology' && (
                <>
                  <div className="hud-panel p-5 space-y-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-sky-400 text-glow">Tham chiếu thực tế</div>
                    <div className="space-y-3">
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl group hover:border-sky-500/30 transition-all cursor-default relative overflow-hidden">
                        <div className="scanline opacity-10" />
                        <div className="text-2xl font-black text-white tracking-tighter relative z-10">6,371 <span className="text-sm font-medium text-slate-500 uppercase">km</span></div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1 group-hover:text-sky-400 transition-colors relative z-10">Bán kính trái đất</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl group hover:border-sky-500/30 transition-all cursor-default relative overflow-hidden">
                        <div className="scanline opacity-10" />
                        <div className="text-2xl font-black text-white tracking-tighter relative z-10">5,972 <span className="text-sm font-medium text-slate-500 uppercase">x10²⁴ kg</span></div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1 group-hover:text-sky-400 transition-colors relative z-10">Khối lượng hành tinh</div>
                      </div>
                    </div>
                  </div>
                  <div className="hud-panel p-5 mt-auto">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-3 text-glow">Thuyết minh chuyên sâu</div>
                    <ScrollArea className="h-48 text-[11px] leading-relaxed text-slate-400 pr-3 font-medium">
                      Trái Đất là hành tinh thứ ba từ Mặt Trời và là hành tinh lớn nhất trong số các hành tinh đá. Cấu trúc đồng tâm của nó phản ánh quá trình hình thành hàng tỷ năm, từ một khối nóng chảy phân hóa theo mật độ.
                    </ScrollArea>
                    <Button className="w-full mt-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-[10px] uppercase tracking-widest h-11 accent-glow active:scale-95 transition-all">
                      TÀI LIỆU BỔ TRỢ (.DOCX)
                    </Button>
                  </div>
                </>
              )}

              {activeModule === 'history' && <HistoryModule />}
              {activeModule === 'geography' && <GeographyModule />}
              {activeModule === 'learning' && <LearningHub />}
            </motion.div>
          </AnimatePresence>
        </aside>

        {/* BOTTOM GLOBAL DOCK */}
        <footer className="col-start-1 col-end-4 row-start-3 flex items-center justify-center pb-8">
          <div className="hud-panel-glass h-16 px-12 flex items-center gap-10">
            <button className="flex flex-col items-center gap-1.5 text-slate-500 hover:text-white transition-all transform hover:scale-110 active:scale-90 ring-0 focus:outline-none">
              <Info className="w-5 h-5" />
              <span className="text-[8px] uppercase font-black tracking-[0.2em]">Hỗ trợ</span>
            </button>
            <div className="w-px h-6 bg-white/10" />
            <div className="flex items-center gap-6">
              <button 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-all active:scale-90"
                onClick={() => setRotationSpeed(rotationSpeed - 0.1)}
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <button 
                className="w-14 h-14 rounded-2xl bg-sky-500 text-slate-950 flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.4)] hover:scale-105 active:scale-90 transition-all group relative overflow-hidden"
                onClick={() => setRotationSpeed(rotationSpeed === 0 ? 0.2 : 0)}
              >
                <div className="absolute inset-x-0 h-[2px] bg-white/40 blur-sm top-0 opacity-50 transition-opacity group-hover:opacity-80" />
                {rotationSpeed === 0 ? 
                  <Zap className="w-6 h-6 fill-current transition-transform group-hover:scale-110" /> : 
                  <div className="flex gap-1.5 animate-pulse">
                    <div className="w-1.5 h-6 bg-current rounded-full" />
                    <div className="w-1.5 h-6 bg-current rounded-full" />
                  </div>
                }
              </button>
              <button 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-all active:scale-90"
                onClick={() => setRotationSpeed(rotationSpeed + 0.1)}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="w-px h-6 bg-white/10" />
            <button 
              className={`flex flex-col items-center gap-1.5 transition-all transform hover:scale-110 active:scale-90 ${showLayers ? 'text-sky-400' : 'text-slate-500 hover:text-white'}`}
              onClick={() => setShowLayers(!showLayers)}
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${showLayers ? 'border-sky-400 bg-sky-400/20 shadow-[0_0_15px_rgba(56,189,248,0.3)]' : 'border-current'}`}>
                {showLayers && <div className="w-2.5 h-2.5 bg-sky-400 rounded-sm" />}
              </div>
              <span className="text-[8px] uppercase font-black tracking-[0.2em]">{showLayers ? 'Lớp phủ On' : 'Lớp phủ Off'}</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
