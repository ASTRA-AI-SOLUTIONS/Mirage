import React, { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Volume2, ArrowLeft, Share2, ThumbsUp, Repeat2, ExternalLink } from 'lucide-react';
import { usePhone } from '../context/PhoneContext';
import { AppState } from '../types';

interface SocialPost {
  id: number;
  platform: 'tiktok' | 'instagram' | 'youtube' | 'x' | 'facebook' | 'linkedin';
  type: 'video' | 'image';
  user: string;
  avatar: string;
  media: string;
  caption: string;
  likes: number;
}

const ALL_POSTS: SocialPost[] = [
  // TikTok Posts
  {
    id: 101,
    platform: 'tiktok',
    type: 'video',
    user: 'cinematic_creators',
    avatar: 'https://picsum.photos/seed/user5/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'Flying through misty mountain peaks at golden hour 🌄✨ #nature #cinematic #fyp',
    likes: 48200,
  },
  {
    id: 102,
    platform: 'tiktok',
    type: 'video',
    user: 'motion_vibes',
    avatar: 'https://picsum.photos/seed/user8/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Super smooth highway drive in the rain 🌧️🏎️ #cars #vibes #foryou',
    likes: 67300,
  },
  {
    id: 103,
    platform: 'tiktok',
    type: 'video',
    user: 'tech_unboxing',
    avatar: 'https://picsum.photos/seed/user22/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Testing the new 3D holographic display 🤯 #tech #unboxing #future',
    likes: 125000,
  },
  {
    id: 104,
    platform: 'tiktok',
    type: 'video',
    user: 'daily_comedy_skits',
    avatar: 'https://picsum.photos/seed/user42/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'When your code compiles on the first try but you do not know why 😂 #programmerhumor #relatable',
    likes: 89000,
  },
  {
    id: 105,
    platform: 'tiktok',
    type: 'video',
    user: 'fitness_journey',
    avatar: 'https://picsum.photos/seed/user45/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Day 30 of the calisthenics challenge. Feeling stronger than ever! 💪 #fitness #workout',
    likes: 210000,
  },

  // Instagram Reels & Posts
  {
    id: 201,
    platform: 'instagram',
    type: 'video',
    user: 'tokyo_night_walks',
    avatar: 'https://picsum.photos/seed/user6/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Late night walks in Shibuya neon lights 🌌✨ #tokyo #japan #reels',
    likes: 92400,
  },
  {
    id: 202,
    platform: 'instagram',
    type: 'video',
    user: 'nature_lens_official',
    avatar: 'https://picsum.photos/seed/user1/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'Sunset over mountain ridge captured on 35mm lens 🏔️📸 #reels',
    likes: 1540,
  },
  {
    id: 203,
    platform: 'instagram',
    type: 'video',
    user: 'culinary_artist',
    avatar: 'https://picsum.photos/seed/user11/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Making the perfect artisanal sourdough bread 🥖👨‍🍳 #baking #foodie',
    likes: 45200,
  },
  {
    id: 204,
    platform: 'instagram',
    type: 'video',
    user: 'fashion_forward',
    avatar: 'https://picsum.photos/seed/user61/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Fall collection lookbook 2026. Which outfit is your favorite? 🧥🍂 #fashion #ootd',
    likes: 38900,
  },
  {
    id: 205,
    platform: 'instagram',
    type: 'video',
    user: 'interior_design_ideas',
    avatar: 'https://picsum.photos/seed/user62/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'Transforming this tiny apartment into a cozy minimalist dream ✨ #interiordesign #makeover',
    likes: 112000,
  },

  // YouTube Shorts
  {
    id: 301,
    platform: 'youtube',
    type: 'video',
    user: 'fantasy_shorts_hd',
    avatar: 'https://picsum.photos/seed/user9/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Ancient temple dragon flight sequence 🐉🔥 #shorts #fantasy',
    likes: 54100,
  },
  {
    id: 302,
    platform: 'youtube',
    type: 'video',
    user: 'wildlife_adventures',
    avatar: 'https://picsum.photos/seed/user3/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Forest camp fire under starry night sky 🔥🌌 #shorts #camping',
    likes: 31000,
  },
  {
    id: 303,
    platform: 'youtube',
    type: 'video',
    user: 'science_explained',
    avatar: 'https://picsum.photos/seed/user18/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'How quantum entanglement actually works ⚛️🧬 #science #education',
    likes: 89000,
  },
  {
    id: 304,
    platform: 'youtube',
    type: 'video',
    user: 'history_in_a_minute',
    avatar: 'https://picsum.photos/seed/user81/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'The real reason the Roman Empire fell... explained in 60 seconds! 🏛️📜 #history',
    likes: 154000,
  },
  {
    id: 305,
    platform: 'youtube',
    type: 'video',
    user: 'guitar_masterclass',
    avatar: 'https://picsum.photos/seed/user82/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Learn this insane fingerpicking pattern in under a minute! 🎸🎶 #music #guitar',
    likes: 67000,
  },

  // X (Twitter)
  {
    id: 401,
    platform: 'x',
    type: 'image',
    user: 'cyber_daily_news',
    avatar: 'https://picsum.photos/seed/user2/100/100',
    media: 'https://picsum.photos/seed/cyberpunk600/600/800',
    caption: 'Futuristic neon city street view tonight in Downtown Tokyo 🏙️',
    likes: 18900,
  },
  {
    id: 402,
    platform: 'x',
    type: 'image',
    user: 'tech_insider',
    avatar: 'https://picsum.photos/seed/user10/100/100',
    media: 'https://picsum.photos/seed/tech55/600/400',
    caption: 'New silicon architectures are changing the game. Are you ready? 🚀',
    likes: 5200,
  },
  {
    id: 403,
    platform: 'x',
    type: 'image',
    user: 'ai_art_gallery',
    avatar: 'https://picsum.photos/seed/user30/100/100',
    media: 'https://picsum.photos/seed/abstract70/600/400',
    caption: 'Exploring latent space in modern generative models. Look at this abstract output! 🎨🤖',
    likes: 12400,
  },
  {
    id: 404,
    platform: 'x',
    type: 'video',
    user: 'crypto_tracker',
    avatar: 'https://picsum.photos/seed/user31/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Market analysis for Q3 looks promising if support holds at 42k 📈📊 #crypto #trading',
    likes: 3100,
  },
  {
    id: 405,
    platform: 'x',
    type: 'image',
    user: 'space_enthusiast',
    avatar: 'https://picsum.photos/seed/user91/100/100',
    media: 'https://picsum.photos/seed/space70/600/500',
    caption: 'Incredible new images from the James Webb telescope. The Pillars of Creation look stunning. 🌌🔭',
    likes: 85200,
  },
  {
    id: 406,
    platform: 'x',
    type: 'video',
    user: 'gaming_news',
    avatar: 'https://picsum.photos/seed/user92/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'First look at the underwater biome in the new open world survival game! 🎮🌊',
    likes: 41200,
  },

  // Facebook Watch
  {
    id: 501,
    platform: 'facebook',
    type: 'video',
    user: 'supercars_daily',
    avatar: 'https://picsum.photos/seed/user12/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'Coastline highway roadtrip in a convertible 🚗💨 #driving #roadtrip',
    likes: 24800,
  },
  {
    id: 502,
    platform: 'facebook',
    type: 'video',
    user: 'overland_expeditions',
    avatar: 'https://picsum.photos/seed/user19/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Offroad dirt trail testing in the mountains 🚘 Offroad life!',
    likes: 38100,
  },
  {
    id: 503,
    platform: 'facebook',
    type: 'video',
    user: 'diy_crafts_home',
    avatar: 'https://picsum.photos/seed/user40/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: '10 amazing home decor tricks you can do this weekend! 🛠️🏡',
    likes: 156000,
  },
  {
    id: 504,
    platform: 'facebook',
    type: 'image',
    user: 'historical_photos',
    avatar: 'https://picsum.photos/seed/user93/100/100',
    media: 'https://picsum.photos/seed/history70/800/600',
    caption: 'Construction of the Golden Gate Bridge, circa 1936. Absolutely magnificent engineering! 🌉',
    likes: 124000,
  },
  {
    id: 505,
    platform: 'facebook',
    type: 'video',
    user: 'funny_pets_daily',
    avatar: 'https://picsum.photos/seed/user94/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'This bunny trying to eat a massive carrot is the cutest thing you will see today! 🐰🥕',
    likes: 350000,
  },

  // LinkedIn
  {
    id: 601,
    platform: 'linkedin',
    type: 'video',
    user: 'tech_innovations_lab',
    avatar: 'https://picsum.photos/seed/user15/100/100',
    media: 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4',
    caption: 'Exploring next-generation digital media rendering algorithms in corporate environments 📈',
    likes: 12900,
  },
  {
    id: 602,
    platform: 'linkedin',
    type: 'video',
    user: 'leadership_insights',
    avatar: 'https://picsum.photos/seed/user55/100/100',
    media: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    caption: 'Effective team building strategies for remote and hybrid workforces in 2026. 💼🤝',
    likes: 8500,
  },
  {
    id: 603,
    platform: 'linkedin',
    type: 'video',
    user: 'startup_founder_journey',
    avatar: 'https://picsum.photos/seed/user60/100/100',
    media: 'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4',
    caption: 'Just closed our Series A! Here are the 3 biggest lessons I learned about pitching VCs. 🚀💡',
    likes: 32400,
  },
  {
    id: 604,
    platform: 'linkedin',
    type: 'image',
    user: 'hr_best_practices',
    avatar: 'https://picsum.photos/seed/user61/100/100',
    media: 'https://picsum.photos/seed/office70/800/500',
    caption: 'Is the 4-day workweek the future? Here is what our latest survey of 10,000 professionals reveals. 📊',
    likes: 15400,
  },
  {
    id: 605,
    platform: 'linkedin',
    type: 'image',
    user: 'design_systems_weekly',
    avatar: 'https://picsum.photos/seed/user62/100/100',
    media: 'https://picsum.photos/seed/design80/800/600',
    caption: 'A sneak peek into our new design system language. Accessibility and modularity at its core. 🎨👩‍💻',
    likes: 21500,
  }
];

// Helper to reliably play video
const VideoPlayer = ({ src, onLoadedData, className }: { src: string, onLoadedData?: () => void, className?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
    }
  }, []);

  return (
    <video 
      ref={videoRef}
      src={src} 
      className={`post-media object-cover ${className || 'w-full h-full'}`}
      autoPlay
      muted={true}
      loop
      playsInline
      onLoadedData={onLoadedData}
    />
  );
};

export const SocialApp = () => {
  const { currentApp, setCurrentApp } = usePhone();
  const containerRef = useRef<HTMLDivElement>(null);

  const activePlatform: SocialPost['platform'] = 
    (currentApp === 'tiktok' || currentApp === 'instagram' || currentApp === 'youtube' || 
     currentApp === 'x' || currentApp === 'facebook' || currentApp === 'linkedin') 
      ? currentApp 
      : 'tiktok';

  const posts = ALL_POSTS.filter((p) => p.platform === activePlatform);

  const isFullScreenStyle = ['tiktok', 'instagram', 'youtube'].includes(activePlatform);

  const getAppHeader = () => {
    switch (activePlatform) {
      case 'tiktok': 
        return (
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 pt-16 text-white bg-gradient-to-b from-black/60 to-transparent">
            <button onClick={() => setCurrentApp('home')} className="p-2 -ml-2 text-white bg-black/20 rounded-full backdrop-blur-md">
              <ArrowLeft size={24} />
            </button>
            <div className="flex gap-4 font-bold text-sm">
              <span className="text-white/60">Following</span>
              <span className="text-white border-b-2 border-white pb-1">For You</span>
            </div>
            <div className="w-10" /> {/* Spacer */}
          </div>
        );
      case 'instagram': 
        return (
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 pt-16 text-white bg-gradient-to-b from-black/60 to-transparent">
            <button onClick={() => setCurrentApp('home')} className="p-2 -ml-2 text-white bg-black/20 rounded-full backdrop-blur-md">
              <ArrowLeft size={24} />
            </button>
            <span className="font-bold text-lg">Reels</span>
            <Share2 size={24} />
          </div>
        );
      case 'youtube': 
        return (
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 pt-16 text-white bg-gradient-to-b from-black/60 to-transparent">
            <button onClick={() => setCurrentApp('home')} className="p-2 -ml-2 text-white bg-black/20 rounded-full backdrop-blur-md">
              <ArrowLeft size={24} />
            </button>
            <span className="font-bold text-lg">Shorts</span>
            <MoreHorizontal size={24} />
          </div>
        );
      case 'x':
        return (
          <div className="h-16 border-b border-white/10 flex items-center justify-between px-4 pt-6 shrink-0 bg-black/90 backdrop-blur-md sticky top-0 z-10">
            <button onClick={() => setCurrentApp('home')} className="text-white p-2 -ml-2">
              <ArrowLeft size={20} />
            </button>
            <span className="font-bold text-lg text-white">For you</span>
            <div className="w-10" />
          </div>
        );
      case 'facebook':
        return (
          <div className="h-16 border-b border-white/10 flex items-center justify-between px-4 pt-6 shrink-0 bg-[#18191A] sticky top-0 z-10">
            <button onClick={() => setCurrentApp('home')} className="text-white p-2 -ml-2">
              <ArrowLeft size={20} />
            </button>
            <span className="font-bold text-lg text-white">Watch</span>
            <div className="w-10" />
          </div>
        );
      case 'linkedin':
        return (
          <div className="h-16 border-b border-white/10 flex items-center justify-between px-4 pt-6 shrink-0 bg-white sticky top-0 z-10">
            <button onClick={() => setCurrentApp('home')} className="text-black p-2 -ml-2">
              <ArrowLeft size={20} />
            </button>
            <span className="font-bold text-lg text-black">Video</span>
            <MoreHorizontal size={20} className="text-black" />
          </div>
        );
      default: return null;
    }
  };

  const handleScroll = () => {
    if (!containerRef.current) return;
    
    const postElements = containerRef.current.querySelectorAll('.social-post');
    let maxVisibleArea = 0;
    let mostVisiblePost: Element | null = null;

    postElements.forEach((post) => {
      const rect = post.getBoundingClientRect();
      const containerRect = containerRef.current!.getBoundingClientRect();
      
      const visibleTop = Math.max(rect.top, containerRect.top);
      const visibleBottom = Math.min(rect.bottom, containerRect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      
      if (visibleHeight > maxVisibleArea) {
        maxVisibleArea = visibleHeight;
        mostVisiblePost = post;
      }
    });

    postElements.forEach(p => p.removeAttribute('data-visible'));
    if (mostVisiblePost) {
      (mostVisiblePost as HTMLElement).setAttribute('data-visible', 'true');
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    setTimeout(handleScroll, 150);
  }, [currentApp]);

  // Full Screen Vertical Feed (TikTok, Reels, Shorts)
  if (isFullScreenStyle) {
    return (
      <div className="absolute inset-0 bg-black text-white font-sans overflow-hidden">
        {getAppHeader()}
        <div 
          className="w-full h-full overflow-y-auto snap-y snap-mandatory no-scrollbar" 
          ref={containerRef}
          onScroll={handleScroll}
        >
          {posts.map((post) => (
            <div key={post.id} className="social-post w-full h-full snap-start relative bg-black flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0">
                {post.type === 'video' ? (
                  <VideoPlayer src={post.media} onLoadedData={handleScroll} />
                ) : (
                  <img src={post.media} className="post-media w-full h-full object-cover" referrerPolicy="no-referrer" onLoad={handleScroll} />
                )}
              </div>
              
              {/* Bottom Gradient for text readability */}
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

              {/* Right Side Actions */}
              <div className="absolute right-3 bottom-20 flex flex-col items-center gap-5 z-10">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden mb-2">
                  <img src={post.avatar} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer">
                    <Heart size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold drop-shadow-md">{post.likes > 1000 ? (post.likes/1000).toFixed(1)+'k' : post.likes}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer">
                    <MessageCircle size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold drop-shadow-md">842</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer">
                    <Bookmark size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold drop-shadow-md">Save</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer">
                    <Share2 size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold drop-shadow-md">Share</span>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-6 left-4 right-16 z-10 space-y-2">
                <h3 className="font-bold text-sm drop-shadow-md">@{post.user}</h3>
                <p className="text-sm line-clamp-2 drop-shadow-md font-light leading-snug">{post.caption}</p>
                {activePlatform === 'tiktok' && (
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <Volume2 size={14} /> <span className="drop-shadow-md">Original Sound - {post.user}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Timeline / Card Feeds (X, Facebook, LinkedIn)
  const isLightMode = activePlatform === 'linkedin';
  
  return (
    <div className={`w-full h-full flex flex-col font-sans ${isLightMode ? 'bg-[#F3F2EF] text-black' : 'bg-black text-white'}`}>
      {getAppHeader()}
      <div 
        className="flex-1 overflow-y-auto pb-10" 
        ref={containerRef}
        onScroll={handleScroll}
      >
        {posts.map((post) => {
          if (activePlatform === 'x') {
            return (
              <div key={post.id} className="social-post border-b border-white/10 p-4 flex gap-3 bg-black">
                <img src={post.avatar} className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="font-bold text-sm text-white truncate">{post.user}</span>
                    <span className="text-zinc-500 text-sm">@{post.user} · 2h</span>
                  </div>
                  <p className="text-[15px] text-white leading-snug mb-3">{post.caption}</p>
                  <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-zinc-900">
                     {post.type === 'video' ? (
                        <VideoPlayer src={post.media} onLoadedData={handleScroll} className="w-full aspect-video" />
                      ) : (
                        <img src={post.media} className="post-media w-full h-auto object-cover max-h-[400px]" onLoad={handleScroll} />
                      )}
                  </div>
                  <div className="flex justify-between items-center mt-3 text-zinc-500 max-w-md">
                    <MessageCircle size={18} />
                    <Repeat2 size={18} />
                    <Heart size={18} />
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
            );
          }

          // Facebook / LinkedIn card style
          return (
            <div key={post.id} className={`social-post mb-2 pb-2 ${isLightMode ? 'bg-white' : 'bg-[#18191A]'}`}>
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src={post.avatar} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className={`font-bold text-sm ${isLightMode ? 'text-black' : 'text-white'}`}>{post.user}</h4>
                    <span className={`text-xs ${isLightMode ? 'text-gray-500' : 'text-zinc-400'}`}>2 hrs ago • 🌎</span>
                  </div>
                </div>
                <MoreHorizontal size={20} className={isLightMode ? 'text-gray-500' : 'text-zinc-400'} />
              </div>
              
              <div className={`px-3 pb-3 text-sm ${isLightMode ? 'text-gray-800' : 'text-zinc-200'}`}>
                {post.caption}
              </div>

              <div className={`w-full bg-${isLightMode ? 'gray-100' : 'black'} relative`}>
                {post.type === 'video' ? (
                    <VideoPlayer src={post.media} onLoadedData={handleScroll} className="w-full aspect-video" />
                  ) : (
                    <img src={post.media} className="post-media w-full h-auto object-cover max-h-[500px]" onLoad={handleScroll} />
                  )}
              </div>

              <div className={`p-3 border-t flex justify-between px-6 ${isLightMode ? 'border-gray-200' : 'border-white/10'} mt-1`}>
                <div className={`flex items-center gap-1.5 text-sm font-medium ${isLightMode ? 'text-gray-500' : 'text-zinc-400'}`}>
                  <ThumbsUp size={20} /> Like
                </div>
                <div className={`flex items-center gap-1.5 text-sm font-medium ${isLightMode ? 'text-gray-500' : 'text-zinc-400'}`}>
                  <MessageCircle size={20} /> Comment
                </div>
                <div className={`flex items-center gap-1.5 text-sm font-medium ${isLightMode ? 'text-gray-500' : 'text-zinc-400'}`}>
                  <Share2 size={20} /> Share
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
