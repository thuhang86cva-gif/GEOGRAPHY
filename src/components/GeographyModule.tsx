import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map as MapIcon, Landmark, Waves, Mountain, Info, ChevronRight, Globe, Navigation } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import geoData from '../../skill-su-dia/dia/data/vietnam-geography-data.json';

export const GeographyModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'regions' | 'sites' | 'nature'>('regions');
  const [selectedRegion, setSelectedRegion] = useState<number | null>(null);

  const { regions, unesco_sites, major_rivers, major_mountains, vietnam_overview } = geoData;

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Overview Block */}
      <div className="hud-panel p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Thông tin tổng quan</span>
            <h3 className="text-sm font-black text-white">{vietnam_overview.official_name}</h3>
          </div>
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Navigation className="w-4 h-4 text-emerald-500" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
            <div className="text-[8px] uppercase font-bold text-slate-500">Thủ đô</div>
            <div className="text-xs font-bold text-white">{vietnam_overview.capital}</div>
          </div>
          <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
            <div className="text-[8px] uppercase font-bold text-slate-500">Diện tích</div>
            <div className="text-xs font-bold text-white">{vietnam_overview.area_km2.toLocaleString()} km²</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-white/5 border border-white/5 rounded-xl shrink-0">
        <button 
          onClick={() => setActiveTab('regions')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'regions' ? 'bg-emerald-500 text-slate-950 px-2' : 'text-slate-500 hover:text-white'}`}
        >
          <MapIcon className="w-3 h-3" />
          Vùng miền
        </button>
        <button 
          onClick={() => setActiveTab('sites')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'sites' ? 'bg-emerald-500 text-slate-950 px-2' : 'text-slate-500 hover:text-white'}`}
        >
          <Landmark className="w-3 h-3" />
          Di sản
        </button>
        <button 
          onClick={() => setActiveTab('nature')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === 'nature' ? 'bg-emerald-500 text-slate-950 px-2' : 'text-slate-500 hover:text-white'}`}
        >
          <Mountain className="w-3 h-3" />
          Tự nhiên
        </button>
      </div>

      {/* Content Area */}
      <div className="hud-panel p-5 flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'regions' && (
            <motion.div 
              key="regions"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex flex-col h-full"
            >
              <ScrollArea className="flex-1 pr-3">
                <div className="space-y-3">
                  {regions.map((region, i) => (
                    <motion.div 
                      key={region.name}
                      onClick={() => setSelectedRegion(selectedRegion === i ? null : i)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${selectedRegion === i ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/5 hover:border-emerald-500/20'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className={`text-[11px] font-bold ${selectedRegion === i ? 'text-white' : 'text-slate-400'}`}>{region.name}</span>
                          <span className="text-[8px] text-slate-500 uppercase tracking-widest">{region.provinces.length} tỉnh/thành</span>
                        </div>
                        <ChevronRight className={`w-3 h-3 transition-transform ${selectedRegion === i ? 'rotate-90 text-emerald-500' : 'text-slate-600'}`} />
                      </div>
                      
                      <AnimatePresence>
                        {selectedRegion === i && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mt-3 pt-3 border-t border-emerald-500/20"
                          >
                            <div className="flex flex-wrap gap-1.5">
                              {region.characteristics.map(c => (
                                <Badge key={c} variant="outline" className="text-[8px] border-emerald-500/20 bg-emerald-500/5 text-emerald-400 h-5 px-1.5 uppercase font-medium">
                                  {c}
                                </Badge>
                              ))}
                            </div>
                            <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                              Bao gồm: {region.provinces.join(', ')}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {activeTab === 'sites' && (
            <motion.div 
              key="sites"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex flex-col h-full"
            >
              <ScrollArea className="flex-1 pr-3">
                <div className="grid grid-cols-1 gap-3">
                  {unesco_sites.map((site, i) => (
                    <div key={site.name} className="p-3 rounded-xl bg-white/5 border border-white/5 group hover:border-emerald-500/30 transition-all">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                          <Landmark className="w-4 h-4 text-emerald-500" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[11px] font-black text-white tracking-tight">{site.name}</span>
                          <span className="text-[9px] text-slate-500 uppercase tracking-widest">{site.province} | {site.year}</span>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge className="text-[8px] bg-sky-500/10 text-sky-400 border-none uppercase h-4 px-1.5">{site.type}</Badge>
                        <div className="flex-1 h-px bg-white/5" />
                        <span className="text-[8px] font-mono text-slate-600">UNESCO REGISTERED</span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {activeTab === 'nature' && (
             <motion.div 
              key="nature"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="flex flex-col h-full gap-4"
             >
               <div className="flex flex-col gap-2">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1 flex items-center gap-2">
                    <Mountain className="w-3 h-3" /> Hệ thống Núi
                 </div>
                 <div className="grid grid-cols-1 gap-2">
                    {major_mountains.slice(0, 3).map(m => (
                      <div key={m.name} className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/5">
                        <span className="text-[10px] font-bold text-slate-300">{m.name}</span>
                        <Badge className="bg-emerald-500/10 text-emerald-400 text-[9px] border-none">{m.elevation_m}m</Badge>
                      </div>
                    ))}
                 </div>
               </div>
               
               <div className="flex flex-col gap-2">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1 flex items-center gap-2">
                    <Waves className="w-3 h-3" /> Hệ thống Sông
                 </div>
                 <div className="grid grid-cols-1 gap-2">
                    {major_rivers.slice(0, 3).map(r => (
                      <div key={r.name} className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/5">
                        <span className="text-[10px] font-bold text-slate-300">{r.name}</span>
                        <span className="text-[9px] font-mono text-slate-500">{r.length_km}km</span>
                      </div>
                    ))}
                 </div>
               </div>
               
               <Button variant="outline" className="w-full mt-auto border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 font-black text-[10px] uppercase h-10 tracking-widest">
                  XEM BẢN ĐỒ CHI TIẾT
               </Button>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
