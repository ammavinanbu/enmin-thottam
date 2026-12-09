"use client";

import { useEffect } from "react";

export default function ClickSound() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const clickAudio = new Audio('/sounds/universfield-computer-mouse-click-352734-link2.0.mp3');
    const buttonAudio = new Audio('/sounds/matthewvakaliuk73627-mouse-click-290204.mp3')

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Language and Theme switch button sounds
      if (target.closest('[data-sound="button"]')) {
        buttonAudio.currentTime = 0;
        buttonAudio.play().catch(() => {});
        return; 
      }

      if (target.closest('a, button, summary')) {
        clickAudio.currentTime = 0;
        clickAudio.play();
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}