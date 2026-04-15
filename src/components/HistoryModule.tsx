import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, ChevronRight, History, Info, Star } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import historyData from '../../skill-su-dia/su/data/vietnam-history-data.json';

export const HistoryModule: React.FC = () => {
  const { periods } = historyData.timeline_overview;
  const [selectedPeriod, setSelectedPeriod] = useState<number>(0);

  const currentPeriod = periods[selectedPeriod];

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Period Selector Timeline */}
      <div className="hud-panel p-4 flex flex-col gap-3">
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500 mb-2">Các thời kỳ lịch sử</div>
        <div className="flex flex-col gap-2">
          {periods.map((period, index) => (
            <motion.div
              key={period.name}
              initial={false}
              animate={{ 
                backgroundColor: selectedPeriod === index ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 0)',
                borderColor: selectedPeriod === index ? 'rgba(245, 158, 11, 0.3)' : 'rgba(255, 255, 255, 0.05)'
              }}
              className={`group flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all hover:bg-white/5`}
              onClick={() => setSelectedPeriod(index)}
            >
              <div 
                className="w-1.5 h-8 rounded-full transition-all group-hover:scale-y-110" 
                style={{ backgroundColor: period.color }} 
              />
              <div className="flex flex-col gap-0.5 overflow-hidden">
                <span className={`text-[11px] font-bold truncate ${selectedPeriod === index ? 'text-white' : 'text-slate-400'}`}>
                  {period.name}
                </span>
                <span className="text-[9px] font-mono text-slate-500">
                  {period.start < 0 ? `${Math.abs(period.start)} TCN` : period.start} - {period.end < 0 ? `${Math.abs(period.end)} TCN` : period.end}
                </span>
              </div>
              {selectedPeriod === index && (
                <motion.div layoutId="period-arrow" className="ml-auto">
                  <ChevronRight className="w-3 h-3 text-amber-500" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Period Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPeriod}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          className="hud-panel p-5 flex flex-col flex-1 min-h-0"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col gap-1">
              <Badge variant="outline" className="w-fit text-[9px] border-amber-500/30 text-amber-500 bg-amber-500/5 uppercase tracking-widest font-black">
                Chi tiết thời kỳ
              </Badge>
              <h3 className="text-lg font-black text-white tracking-tight leading-none mt-1">{currentPeriod.name}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <History className="w-5 h-5 text-amber-500" />
            </div>
          </div>

          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            Sự kiện tiêu biểu
          </div>

          <ScrollArea className="flex-1 pr-3">
            <div className="space-y-3">
              {currentPeriod.key_events.map((event, i) => (
                <motion.div 
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  key={event} 
                  className="p-3 rounded-xl bg-white/5 border border-white/5 flex gap-3 group hover:border-amber-500/30 transition-colors"
                >
                  <div className="w-5 h-5 rounded bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[9px] font-bold text-amber-500">{i + 1}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-medium group-hover:text-white transition-colors">{event}</p>
                </motion.div>
              ))}
            </div>
          </ScrollArea>

          <Button className="w-full mt-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest h-10 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            NGHIÊN CỨU CHI TIẾT
          </Button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
