import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Film, Maximize2, Shield, Radio, Activity } from 'lucide-react';

export default function CrewVideoCard() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!document.fullscreenElement) {
        videoRef.current.requestFullscreen().catch(err => console.error(err));
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="glass-panel p-4 rounded-3xl border border-amber-500/30 shadow-2xl space-y-3 relative overflow-hidden backdrop-blur-2xl">
      {/* CARD TOP HEADER */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-slate-950 font-bold shadow-md shadow-amber-500/30">
            <Film className="w-4 h-4 text-slate-950" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold tracking-wider text-white uppercase font-mono flex items-center gap-1.5">
              <span>CREW AREA DISPLAY</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            </h3>
            <p className="text-[10px] text-amber-400 font-mono">LIVE FLIGHT DECK FEED</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-[10px] font-mono text-cyan-300 glass-pill px-2.5 py-1 rounded-full border border-amber-400/30">
          <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>38,000 FT</span>
        </div>
      </div>

      {/* FOREGROUND VIDEO CONTAINER */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-400/40 bg-slate-950 shadow-xl group aspect-video">
        
        {/* VIDEO ELEMENT IN FRONT */}
        <video
          ref={videoRef}
          src="/Agent_CrewArea.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* SPATIAL VIDEO HUD OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 p-3 flex flex-col justify-between pointer-events-none">
          {/* Top HUD Stats */}
          <div className="flex items-center justify-between text-[9px] font-mono text-amber-300">
            <span className="bg-slate-900/80 px-2 py-0.5 rounded border border-amber-400/30 flex items-center gap-1">
              <Radio className="w-3 h-3 text-amber-400" /> CAM-01: CREW LOUNGE
            </span>
            <span className="bg-slate-900/80 px-2 py-0.5 rounded border border-cyan-400/30 text-cyan-300">
              AUDIO: {isMuted ? 'MUTED' : 'LIVE UNMUTED'}
            </span>
          </div>

          {/* Bottom Video Controls Toolbar */}
          <div className="flex items-center justify-between pointer-events-auto pt-2 border-t border-white/10">
            <div className="flex items-center space-x-2">
              <button
                onClick={togglePlay}
                className="w-8 h-8 rounded-lg bg-amber-500/20 hover:bg-amber-500/40 border border-amber-400/50 flex items-center justify-center text-amber-300 transition-all"
                title={isPlaying ? "Pause Video" : "Play Video"}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                onClick={toggleMute}
                className="w-8 h-8 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-400/50 flex items-center justify-center text-cyan-300 transition-all"
                title={isMuted ? "Unmute Audio" : "Mute Audio"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>

            <button
              onClick={toggleFullscreen}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-slate-200 transition-all"
              title="Fullscreen Video"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* TELEMETRY FOOTER */}
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
        <span className="text-amber-400 flex items-center gap-1">
          <Shield className="w-3 h-3" /> CABIN PRESSURE: NORMAL
        </span>
        <span className="text-cyan-300">SYSTEM SYNCED</span>
      </div>
    </div>
  );
}
