"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const previousPathRef = useRef(pathname);

  // Nettoyer les timers
  const cleanup = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  // Terminer la progression
  const completeProgress = useCallback(() => {
    cleanup();
    setProgress(100);

    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
      setProgress(0);
    }, 300);
  }, [cleanup]);

  // Démarrer la progression
  const startProgress = useCallback(() => {
    cleanup();
    setIsVisible(true);
    setProgress(10);

    // Progression rapide au début, puis ralentit
    let currentProgress = 10;
    intervalRef.current = setInterval(() => {
      currentProgress += Math.random() * 10 + 3;
      if (currentProgress >= 90) {
        currentProgress = 90;
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
      setProgress(currentProgress);
    }, 100);

    // Timeout de sécurité - compléter après 5 secondes max
    timeoutRef.current = setTimeout(() => {
      completeProgress();
    }, 5000);
  }, [cleanup, completeProgress]);

  // Détecter les changements de route
  useEffect(() => {
    const currentPath = pathname + (searchParams?.toString() || "");
    const previousPath = previousPathRef.current;

    if (currentPath !== previousPath && isVisible) {
      completeProgress();
    }

    previousPathRef.current = pathname;
  }, [pathname, searchParams, isVisible, completeProgress]);

  // Écouter les clics sur les liens
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a");

      if (link && link.href) {
        try {
          const url = new URL(link.href);
          const isInternal = url.origin === window.location.origin;
          const currentPath = window.location.pathname + window.location.search;
          const newPath = url.pathname + url.search;
          const isDifferentPage = newPath !== currentPath;
          const isNotAnchor = !url.hash || url.pathname !== window.location.pathname;

          if (isInternal && isDifferentPage && isNotAnchor && !link.target) {
            startProgress();
          }
        } catch {
          // URL invalide, ignorer
        }
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
      cleanup();
    };
  }, [startProgress, cleanup]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-0.5 bg-gray-200/30 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#E35614] to-orange-400 shadow-[0_0_8px_rgba(227,86,20,0.6)]"
        style={{
          width: `${progress}%`,
          transition: progress === 0 ? "none" : progress === 100 ? "width 0.2s ease-out" : "width 0.1s linear",
        }}
      />
    </div>
  );
}
