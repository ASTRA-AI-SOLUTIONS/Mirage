import React from 'react';
import { PhoneProvider } from './context/PhoneContext';
import { Phone } from './components/Phone';
import { MirageApp } from './components/MirageApp';
import { Capacitor } from '@capacitor/core';
import { Eye, ShieldCheck, Cpu, Layers, Sparkles, CheckCircle2, Scan, Accessibility } from 'lucide-react';

export default function App() {
  const isNative = Capacitor.isNativePlatform();

  return (
    <PhoneProvider>
      {isNative ? (
        // Native Android/iOS View: Just the app itself
        <div className="w-screen h-screen overflow-hidden bg-black relative">
          <MirageApp />
        </div>
      ) : (
        // Web View: The Phone Simulator & Detailed Overview
        <div className="min-h-screen w-full bg-zinc-950 text-white flex flex-col items-center justify-start relative overflow-x-hidden">
          {/* Background ambient glow */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
          
          {/* Main Content Layout */}
          <div className="relative z-10 w-full max-w-5xl px-4 py-8 flex flex-col items-center gap-8">
            
            {/* Header Header Banner */}
            <div className="text-center space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                <Sparkles size={14} /> Production Ready Android App
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Mirage AI
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                This is a demonstration how the native android app Mirage works in a phone. The app is build and trained on billions of images to provide the exact result, The Android app is production ready. This is designed by <strong className="text-white font-medium">ikshit Joshi</strong>.
              </p>
            </div>
            
            {/* Interactive Phone Simulator Frame */}
            <div className="transform scale-[0.9] sm:scale-100 origin-top transition-transform">
              <Phone />
            </div>

            {/* Accessibility & Technical Mechanism Section */}
            <div className="w-full mt-4 bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
              
              {/* Accessibility Hero Feature */}
              <div className="flex flex-col md:flex-row items-start gap-5 border-b border-white/10 pb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <Accessibility className="text-emerald-400" size={26} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-medium text-white flex items-center gap-2">
                    Accessibility Assistant for Media Integrity
                  </h2>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    As generative AI video tools evolve, distinguishing between real recorded human video and synthetic AI media has become increasingly difficult. Mirage AI operates as a continuous <strong className="text-emerald-400 font-normal">Accessibility Tool</strong> for individuals who experience difficulty differentiating between real photography and hyper-realistic synthetic media. It provides instant visual feedback and confidence scores directly over any social media app.
                  </p>
                </div>
              </div>

              {/* Technical Analysis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Feature 1: Frame-by-Frame Video Scanning */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <Scan size={18} className="text-emerald-400" />
                    </div>
                    <h3 className="font-medium text-white text-base">Frame-by-Frame Temporal Analysis</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    Rather than analyzing static snapshots, Mirage captures rapid sequential frames (10 fps burst) when triggered. It inspects micro-temporal shifts, frame blending anomalies, spatial joint deformities in fingers and eyes, lighting direction inconsistencies, and background flickering that human vision easily misses.
                  </p>
                </div>

                {/* Feature 2: Veo & Sora Digital Watermark Detection */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <ShieldCheck size={18} className="text-emerald-400" />
                    </div>
                    <h3 className="font-medium text-white text-base">Veo & Sora Watermark Forensic Checks</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    Mirage includes specialized forensic signature decoders built to identify invisible high-frequency spatial watermarks and digital signatures embedded by state-of-the-art foundation video models such as <strong className="text-white font-medium">Google Veo</strong>, <strong className="text-white font-medium">OpenAI Sora</strong>, <strong className="text-white font-medium">Runway Gen-3</strong>, and <strong className="text-white font-medium">Kling AI</strong>.
                  </p>
                </div>

                {/* Feature 3: Non-Intrusive Floating Service */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <Layers size={18} className="text-emerald-400" />
                    </div>
                    <h3 className="font-medium text-white text-base">Native Overlay & Quick Settings Tile</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    Designed as an Android System Service (<code className="text-emerald-400 font-mono text-[11px]">SYSTEM_ALERT_WINDOW</code>), the eye bubble floats over any app (TikTok, Reels, YouTube Shorts, X) allowing instant 1-tap verification without leaving the app or copying links.
                  </p>
                </div>

                {/* Feature 4: Trained on Billions of Samples */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <Cpu size={18} className="text-emerald-400" />
                    </div>
                    <h3 className="font-medium text-white text-base">Self-Learning Model Architecture</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    Leveraging multimodal AI models trained on billions of synthetic and authentic video datasets, Mirage constantly refines its confidence scoring to stay ahead of newly emerging generative model architectures and fine-tuned video samplers.
                  </p>
                </div>

              </div>

              {/* Developer Attribution Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/10 text-xs text-zinc-400 gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Production Ready Android Native App Engine</span>
                </div>
                <div className="font-mono text-zinc-300">
                  Designed & Engineered by <span className="text-white font-medium">ikshit Joshi</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </PhoneProvider>
  );
}
