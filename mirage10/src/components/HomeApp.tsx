import React from 'react';
import { usePhone } from '../context/PhoneContext';
import { AppState } from '../types';
import { Eye, Instagram, Youtube, Twitter, Facebook, Linkedin, Video } from 'lucide-react';

interface AppIconProps {
  name: string;
  app: AppState;
  icon: React.ReactNode;
  bgClass: string;
}

export const HomeApp = () => {
  const { setCurrentApp } = usePhone();

  const apps: AppIconProps[] = [
    {
      name: 'Mirage AI',
      app: 'mirage',
      icon: <Eye className="text-emerald-400" size={28} />,
      bgClass: 'bg-zinc-900 border border-emerald-500/30 shadow-emerald-950/50',
    },
    {
      name: 'TikTok',
      app: 'tiktok',
      icon: (
        <div className="font-black text-xl tracking-tighter text-white flex items-center justify-center">
          <span className="text-cyan-400 drop-shadow-[1px_1px_0px_rgba(239,68,68,1)]">d</span>
        </div>
      ),
      bgClass: 'bg-black border border-white/20',
    },
    {
      name: 'Instagram',
      app: 'instagram',
      icon: <Instagram className="text-white" size={26} />,
      bgClass: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600',
    },
    {
      name: 'YouTube',
      app: 'youtube',
      icon: <Youtube className="text-white fill-white" size={26} />,
      bgClass: 'bg-red-600',
    },
    {
      name: 'X',
      app: 'x',
      icon: <Twitter className="text-white fill-white" size={24} />,
      bgClass: 'bg-black border border-white/20',
    },
    {
      name: 'Facebook',
      app: 'facebook',
      icon: <Facebook className="text-white fill-white" size={26} />,
      bgClass: 'bg-blue-600',
    },
    {
      name: 'LinkedIn',
      app: 'linkedin',
      icon: <Linkedin className="text-white fill-white" size={24} />,
      bgClass: 'bg-sky-700',
    },
  ];

  return (
    <div className="w-full h-full bg-[url('https://picsum.photos/seed/wallpaper/400/800')] bg-cover bg-center pt-16 px-6">
      <div className="grid grid-cols-4 gap-x-4 gap-y-6">
        {apps.map((item) => (
          <button
            key={item.app}
            className="flex flex-col items-center gap-1.5 focus:outline-none group active:scale-95 transition-transform"
            onClick={() => setCurrentApp(item.app)}
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all group-hover:scale-105 ${item.bgClass}`}
            >
              {item.icon}
            </div>
            <span className="text-white text-[11px] font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] truncate max-w-[64px]">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
