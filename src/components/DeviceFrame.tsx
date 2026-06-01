import React, { useState, useEffect } from 'react';
import { Bluetooth, Wifi, Battery, Radio } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export default function DeviceFrame({ children }: DeviceFrameProps) {
  const [time, setTime] = useState('');

  // Update mock battery and current real time in the status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[410px] h-[820px] bg-slate-900 rounded-[55px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border-4 border-slate-950 flex flex-col overflow-hidden">
      {/* Speaker notch / Dynamic Island Mock */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-full z-45 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-800 rounded-full absolute top-1.5" />
        <div className="w-2.5 h-2.5 bg-[#090D16] rounded-full absolute right-3.5 top-1.5 border border-slate-900" />
      </div>

      {/* SideButtons Aesthetics */}
      <div className="absolute left-[-4px] top-32 w-[4px] h-14 bg-slate-800 rounded-r" />
      <div className="absolute left-[-4px] top-48 w-[4px] h-12 bg-slate-800 rounded-r" />
      <div className="absolute left-[-4px] top-64 w-[4px] h-12 bg-slate-800 rounded-r" />
      <div className="absolute right-[-4px] top-40 w-[4px] h-20 bg-slate-800 rounded-l" />

      {/* Inner Screen Container */}
      <div className="relative w-full h-full bg-slate-50 rounded-[42px] flex flex-col overflow-hidden border-2 border-slate-950 select-none">
        {/* Customized Mobile Status Bar */}
        <div className="bg-slate-900 text-white px-7 pt-4 pb-2.5 flex items-center justify-between z-40">
          <span className="text-xs font-black tracking-wide font-sans">{time || '10:00'}</span>
          
          <div className="flex items-center gap-1.5">
            <Bluetooth className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            <Wifi className="w-3.5 h-3.5 text-white" />
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <div className="flex items-center gap-0.5 ml-1">
              <span className="text-[10px] font-bold font-mono text-emerald-300">100%</span>
              <Battery className="w-[18px] h-[10px] text-emerald-400 stroke-[2.5]" />
            </div>
          </div>
        </div>

        {/* Dynamic App Content */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* Bottom OS Home Indicator Bar */}
        <div className="bg-white py-2 flex items-center justify-center z-40 border-t border-slate-100">
          <div className="w-28 h-1 bg-slate-900 rounded-full" />
        </div>
      </div>
    </div>
  );
}
