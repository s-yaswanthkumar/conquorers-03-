import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Film } from 'lucide-react';

export default function BackgroundVideo() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dimLevel, setDimLevel] = useState(0.65); // Default overlay dim level

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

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

  return (
    <>
      {/* BACKGROUND VIDEO LAYER */}
      <div className="video-background-wrap">
        <video
          ref={videoRef}
          src="/Agent_CrewArea.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="video-background-media"
        />
        {/* FROSTED ATMOSPHERIC OVERLAY */}
        <div
          className="video-overlay-tint"
          style={{
            background: `radial-gradient(circle at 50% 20%, rgba(0, 242, 254, 0.15) 0%, transparent 60%),
                         radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.12) 0%, transparent 50%),
                         linear-gradient(180deg, rgba(7, 10, 18, ${dimLevel - 0.1}) 0%, rgba(15, 23, 42, ${dimLevel + 0.15}) 100%)`
          }}
        />
      </div>

      {/* FLOATING CREW AREA VIDEO CONTROLLER BADGE */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="glass-panel p-2 rounded-2xl flex items-center space-x-2 border border-white/20 shadow-2xl backdrop-blur-xl text-xs">
          <div className="flex items-center space-x-2 px-2 text-cyan-300 font-mono text-[11px]">
            <Film className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="hidden sm:inline">CREW AREA AMBIANCE</span>
          </div>

          <button
            onClick={togglePlay}
            className="w-7 h-7 rounded-lg glass-card flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            title={isPlaying ? "Pause background ambiance" : "Play background ambiance"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={toggleMute}
            className="w-7 h-7 rounded-lg glass-card flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            title={isMuted ? "Unmute crew area audio" : "Mute crew area audio"}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
          </button>
        </div>
      </div>
    </>
  );
}
