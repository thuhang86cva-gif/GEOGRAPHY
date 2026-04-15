import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, Zap, Award, BookOpen, 
  CheckCircle2, HelpCircle, RefreshCw, 
  MessageSquare, Sparkles, Brain 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

export const LearningHub: React.FC = () => {
  const [view, setView] = useState<'overview' | 'quiz' | 'ai'>('overview');
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const sampleQuestions = [
    {
      q: "Ai là người lãnh đạo cuộc khởi nghĩa Lam Sơn giành độc lập?",
      options: ["Lý Thái Tổ", "Lê Lợi", "Nguyễn Huệ", "Trần Hưng Đạo"],
      correct: 1
    },
    {
      q: "Đỉnh núi nào được mệnh danh là 'Nóc nhà Đông Dương'?",
      options: ["Bạch Mã", "Ngọc Linh", "Fansipan", "Pù Si Lung"],
      correct: 2
    },
    {
      q: "Sự kiện nào đánh dấu mốc quan trọng trong năm 1975?",
      options: ["Chiến dịch Điện Biên Phủ", "Cách mạng Tháng 8", "Giải phóng miền Nam, thống nhất đất nước", "Đổi mới kinh tế"],
      correct: 2
    }
  ];

  return (
    <div className="flex flex-col h-full gap-4">
      {/* AI Assistant Callout */}
      <div className="hud-panel p-4 bg-indigo-500/10 border-indigo-500/20 flex flex-col gap-3 relative overflow-hidden group">
        <div className="scanline opacity-20" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Trợ lý AI Antigravity</span>
            <span className="text-xs font-bold text-white">Tôi có thể giúp gì cho bạn?</span>
          </div>
        </div>
        <Button 
          onClick={() => setView('ai')}
          className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-black text-[9px] uppercase tracking-[0.2em] h-8 rounded-lg relative z-10"
        >
          HỎI TRỢ LÝ
        </Button>
      </div>

      {/* Main Experience Panel */}
      <div className="hud-panel p-5 flex-1 min-h-0 flex flex-col relative">
        <AnimatePresence mode="wait">
          {view === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col h-full"
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Lộ trình học tập</div>
              <ScrollArea className="flex-1 pr-3">
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-1">
                         <span className="text-xs font-black text-white">Kiến thức tổng quát</span>
                         <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">3 nhiệm vụ hôm nay</span>
                      </div>
                      <Badge className="bg-indigo-500/10 text-indigo-400 border-none text-[9px]">68%</Badge>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[68%]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    <Button 
                      onClick={() => setView('quiz')}
                      variant="ghost" 
                      className="justify-start gap-3 h-14 bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/5 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                        <Brain className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col items-start uppercase">
                        <span className="text-[10px] font-black text-white">Chế độ Quiz</span>
                        <span className="text-[8px] text-slate-500 tracking-widest">Kiểm tra năng lực</span>
                      </div>
                    </Button>
                    <Button variant="ghost" className="justify-start gap-3 h-14 bg-white/5 border border-white/5 opacity-50 cursor-not-allowed">
                      <div className="w-8 h-8 rounded-lg bg-slate-500/10 flex items-center justify-center text-slate-400">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col items-start uppercase">
                        <span className="text-[10px] font-black text-white">Flashcards</span>
                        <span className="text-[8px] text-slate-500 tracking-widest">Ghi nhớ nhanh</span>
                      </div>
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 block">Huy hiệu đã đạt</span>
                    <div className="grid grid-cols-4 gap-2">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="aspect-square rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                          <Award className={`w-5 h-5 ${i < 3 ? 'text-amber-500' : 'text-slate-700 opacity-30'}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </motion.div>
          )}

          {view === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                 <Button onClick={() => {setView('overview'); setQuizStarted(false);}} variant="ghost" className="h-8 px-2 text-slate-500 hover:text-white">
                    <RefreshCw className="w-3 h-3 mr-2" /> 
                    <span className="text-[9px] font-black uppercase tracking-widest">Thoát</span>
                 </Button>
                 <div className="text-[10px] font-mono text-indigo-400">QUẾS: {currentQuestion + 1} / {sampleQuestions.length}</div>
              </div>

              {!quizStarted ? (
                <div className="flex-1 flex flex-col justify-center items-center gap-6 text-center">
                   <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <Brain className="w-10 h-10 text-indigo-500 animate-pulse" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <h4 className="text-sm font-black text-white uppercase tracking-widest">Hệ thống Đánh giá</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed px-6">
                        Bài kiểm tra tổng hợp kiến thức Lịch sử và Địa lý. Bạn đã sẵn sàng?
                      </p>
                   </div>
                   <Button 
                    onClick={() => setQuizStarted(true)}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] uppercase tracking-[0.2em] h-12 shadow-[0_0_20px_rgba(52,211,153,0.3)]"
                   >
                     BẮT ĐẦU NGAY
                   </Button>
                </div>
              ) : currentQuestion < sampleQuestions.length ? (
                <div className="flex-1 flex flex-col">
                   <div className="bg-white/5 border border-white/10 p-4 rounded-xl mb-4 min-h-24 flex items-center justify-center text-center">
                      <p className="text-xs font-bold text-white leading-relaxed">
                        {sampleQuestions[currentQuestion].q}
                      </p>
                   </div>
                   <div className="grid grid-cols-1 gap-2">
                      {sampleQuestions[currentQuestion].options.map((opt, i) => (
                        <Button 
                          key={i}
                          onClick={() => {
                            if (i === sampleQuestions[currentQuestion].correct) setScore(score + 1);
                            setCurrentQuestion(currentQuestion + 1);
                          }}
                          variant="outline"
                          className="h-12 justify-start px-4 border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-slate-300 hover:text-white text-[11px] font-medium"
                        >
                          <span className="w-5 h-5 rounded-full bg-white/5 mr-3 flex items-center justify-center text-[9px] font-mono">{String.fromCharCode(65 + i)}</span>
                          {opt}
                        </Button>
                      ))}
                   </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-center items-center gap-6 text-center">
                   <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                   </div>
                   <div className="flex flex-col gap-1">
                      <h4 className="text-xl font-black text-white">HOÀN THÀNH!</h4>
                      <div className="text-3xl font-black text-emerald-400 mt-2">{((score/sampleQuestions.length)*100).toFixed(0)}%</div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">{score} câu đúng trên {sampleQuestions.length}</p>
                   </div>
                   <Button 
                    onClick={() => {setView('overview'); setCurrentQuestion(0); setScore(0); setQuizStarted(false);}}
                    className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-black text-[11px] uppercase tracking-[0.2em] h-12"
                   >
                     VỀ TRANG CHỦ
                   </Button>
                </div>
              )}
            </motion.div>
          )}

          {view === 'ai' && (
            <motion.div 
              key="ai"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col h-full"
            >
              <div className="flex items-center gap-2 mb-6">
                <Button onClick={() => setView('overview')} variant="ghost" className="h-8 w-8 p-0 text-slate-500">
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </Button>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Trò chuyện với AI</span>
              </div>
              
              <ScrollArea className="flex-1 pr-3 mb-4">
                <div className="space-y-4">
                   <div className="flex gap-3">
                      <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center shrink-0">
                         <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-white/5 border border-white/5 p-3 rounded-2xl rounded-tl-none text-[11px] text-slate-300 leading-relaxed">
                        Xin chào! Tôi là trợ lý học tập AI. Bạn muốn tìm hiểu thêm về chủ đề nào hôm nay? 🌍
                      </div>
                   </div>
                   <div className="grid grid-cols-1 gap-2">
                      {["Giải thích về triều đại nhà Trần?", "Địa hình Tây Nguyên có gì đặc biệt?", "UNESCO công nhận bao nhiêu di sản VN?"].map(p => (
                        <button key={p} className="text-left p-2 rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-[9px] text-indigo-300 hover:bg-indigo-500/10 transition-colors">
                          {p}
                        </button>
                      ))}
                   </div>
                </div>
              </ScrollArea>
              
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Nhập câu hỏi của bạn..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[11px] text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors pr-12"
                />
                <Button className="absolute right-1.5 top-1.5 w-8 h-8 rounded-lg bg-indigo-500 hover:bg-sky-400 p-0 shadow-lg accent-glow">
                   <Zap className="w-4 h-4 text-slate-950" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Profile Stats Footer */}
      <div className="hud-panel p-3 grid grid-cols-2 gap-3">
         <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-500/10 flex items-center justify-center">
              <Zap className="w-3 h-3 text-amber-500" />
            </div>
            <div className="flex flex-col">
               <span className="text-[8px] text-slate-500 font-bold uppercase">Streak</span>
               <span className="text-xs font-black text-white">12 Ngày</span>
            </div>
         </div>
         <div className="flex items-center gap-2 border-l border-white/5 pl-3">
            <div className="w-7 h-7 rounded bg-sky-500/10 flex items-center justify-center">
              <Award className="w-3 h-3 text-sky-400" />
            </div>
            <div className="flex flex-col">
               <span className="text-[8px] text-slate-500 font-bold uppercase">Rank</span>
               <span className="text-xs font-black text-white">#420</span>
            </div>
         </div>
      </div>
    </div>
  );
};
