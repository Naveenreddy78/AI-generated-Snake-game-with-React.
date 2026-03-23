import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/300/300"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Digital Dreams",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber/300/300"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "Retro Pulse",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/drive/300/300"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-black/60 backdrop-blur-xl rounded-3xl p-6 border border-pink-500/20 shadow-[0_0_50px_rgba(236,72,153,0.1)]">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="relative w-24 h-24 rounded-2xl object-cover border border-white/10"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute bottom-2 right-2 flex gap-1">
              <div className="w-1 h-3 bg-cyan-400 animate-[bounce_1s_infinite_0ms]"></div>
              <div className="w-1 h-4 bg-pink-500 animate-[bounce_1s_infinite_200ms]"></div>
              <div className="w-1 h-2 bg-cyan-400 animate-[bounce_1s_infinite_400ms]"></div>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold text-lg truncate tracking-tight">{currentTrack.title}</h3>
          <p className="text-pink-500/80 text-sm font-medium truncate uppercase tracking-widest">{currentTrack.artist}</p>
          
          <div className="mt-4 flex items-center gap-4">
            <button onClick={prevTrack} className="text-slate-400 hover:text-cyan-400 transition-colors">
              <SkipBack size={20} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={nextTrack} className="text-slate-400 hover:text-cyan-400 transition-colors">
              <SkipForward size={20} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 to-pink-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-500 font-mono uppercase tracking-tighter">
          <span>00:00</span>
          <div className="flex items-center gap-1">
            <Volume2 size={10} />
            <span>AUTO-GAIN ENABLED</span>
          </div>
          <span>03:45</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Music size={14} className="text-cyan-500" />
            <span className="font-mono uppercase tracking-widest">Playlist</span>
          </div>
          <span className="text-[10px] opacity-50">3 TRACKS LOADED</span>
        </div>
        <div className="mt-3 space-y-1">
          {TRACKS.map((track, idx) => (
            <button 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                currentTrackIndex === idx ? 'bg-white/5 text-cyan-400' : 'hover:bg-white/5 text-slate-500'
              }`}
            >
              <span className="text-[11px] font-medium truncate">{track.title}</span>
              {currentTrackIndex === idx && isPlaying && <div className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]"></div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
