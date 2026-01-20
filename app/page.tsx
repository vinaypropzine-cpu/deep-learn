"use client";
import React, { useState, useEffect } from 'react';

export default function SkillApp() {
  const START_TIME = 3600;
  const [seconds, setSeconds] = useState<number>(START_TIME);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [entry, setEntry] = useState<string>('');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  const formatTime = (s: number): string => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const downloadNotes = () => {
    if (!entry.trim()) {
      alert("Please write something before downloading.");
      return;
    }

    const blob = new Blob([entry], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    // Create a filename with the current date
    const date = new Date().toISOString().split('T')[0];
    link.download = `practice-notes-${date}.txt`;
    link.href = url;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex flex-col items-center justify-start min-h-screen p-12 bg-[#FDFBF7]">


      {/* 1. Timer & Button Group (Absolute Positioning) */}
      <div className="mt-8 text-center select-none flex flex-col items-center relative">
        <h1 className="text-[12rem] font-thin tracking-tighter text-gray-900 leading-none opacity-80 font-sans"
        style={{ marginTop: '30px' }}
        >
          {formatTime(seconds)}
        </h1>

        {/* BEGIN BUTTON - Now absolutely positioned to ignore the timer's box */}
        {/* BUTTON GROUP - Absolutely positioned below the timer */}
        {/* BUTTON GROUP - Fixed Centering and Gap */}
        {/* BUTTON GROUP - Simplified for physical spacing */}
        {/* BUTTON GROUP - Updated for better spacing */}
        <div className="absolute bottom-[60px] left-1/2 -translate-x-1/2 flex gap-6 items-center justify-center w-full max-w-2xl">

          {/* BEGIN / PAUSE BUTTON */}
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-[40px] py-[15px] border-[1px] border-gray-900 rounded-full text-2xl uppercase tracking-[0.6em] font-light hover:bg-black hover:text-white transition-all duration-500 shadow-sm active:scale-95 bg-[#FDFBF7]"
            style={{ marginRight: '20px' }}
          >
            {isActive ? 'Pause' : 'Begin'}
          </button>

          {/* RESET BUTTON */}
          <button
            onClick={() => {
              setIsActive(false);
              setSeconds(START_TIME);
            }}
            className="px-[40px] py-[15px] border-[1px] border-gray-900 rounded-full text-2xl uppercase tracking-[0.6em] font-light hover:bg-black hover:text-white transition-all duration-500 shadow-sm active:scale-95 bg-[#FDFBF7]"
            style={{ marginRight: '20px' }}
          >
            Reset
          </button>
          {/* DOWNLOAD BUTTON */}
          <button
            onClick={downloadNotes}
            className="px-[40px] py-[15px] border-[1px] border-gray-900 rounded-full text-xl uppercase tracking-[0.4em] font-light hover:bg-black hover:text-white transition-all duration-500 shadow-sm active:scale-95 bg-[#FDFBF7]"
          >
            Download
          </button>
        </div>

      </div>

      {/* 2. THE BIG GAP - Pushing the Diary way down */}
      <div className="mt-64 w-full max-w-5xl relative px-10 mb-20">
        <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-red-100" />

        <textarea
          value={entry}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEntry(e.target.value)}
          placeholder="Start writing what u have learned in this session"
          className="w-full h-[40vh] bg-transparent border-none focus:ring-0 text-[26px] leading-[36px] text-gray-800 resize-none font-handwriting placeholder:opacity-30"
          style={{
            backgroundImage: 'linear-gradient(transparent, transparent 35px, #E5E2DA 35px)',
            backgroundSize: '100% 36px',
          }}
          spellCheck="false"
        />
      </div>

      <footer className="fixed bottom-8 text-[10px] text-gray-400 uppercase tracking-[0.4em]">
        Deliberate Practice • Hour 1 of 20
      </footer>
    </main>
  );
}