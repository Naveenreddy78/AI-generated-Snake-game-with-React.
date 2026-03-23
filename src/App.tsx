import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-8 flex justify-between items-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            N
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter uppercase">Neon Snake</h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-[0.3em] uppercase">Audio-Visual Sync v1.0</p>
          </div>
        </motion.div>

        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-400"
        >
          <a href="#" className="hover:text-cyan-400 transition-colors">Arcade</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Leaderboard</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Settings</a>
          <button className="px-4 py-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
            Connect
          </button>
        </motion.nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Info & Stats */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl font-light italic serif tracking-tight text-slate-300">
              Retro <span className="text-cyan-400 font-bold not-italic">Future</span>
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Experience the classic snake protocol enhanced with neural-link audio synchronization. 
              Navigate the grid while the synth-wave frequencies guide your movement.
            </p>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500">Global Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-mono font-bold">1.2M</p>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Total Dots</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold">42K</p>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Active Players</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="p-2 text-slate-500 hover:text-white transition-colors"><Github size={20} /></button>
            <button className="p-2 text-slate-500 hover:text-white transition-colors"><Twitter size={20} /></button>
            <button className="p-2 text-slate-500 hover:text-white transition-colors"><ExternalLink size={20} /></button>
          </div>
        </motion.div>

        {/* Center Column: Game */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Column: Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex justify-center lg:justify-end"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      {/* Footer / Marquee */}
      <footer className="relative z-10 mt-20 border-t border-white/5 py-8">
        <div className="overflow-hidden whitespace-nowrap flex group">
          <div className="animate-[marquee_30s_linear_infinite] flex gap-12 text-[10px] font-mono uppercase tracking-[0.5em] text-slate-700">
            <span>System Online // Neural Link Established // Audio Sync Active // Grid Initialized // System Online // Neural Link Established // Audio Sync Active // Grid Initialized //</span>
            <span>System Online // Neural Link Established // Audio Sync Active // Grid Initialized // System Online // Neural Link Established // Audio Sync Active // Grid Initialized //</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-8 flex justify-between items-center text-[10px] text-slate-600 font-mono uppercase tracking-widest">
          <p>© 2026 NEON SNAKE PROTOCOL</p>
          <p>LATENCY: 14MS // SERVER: ASIA-SE-1</p>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
