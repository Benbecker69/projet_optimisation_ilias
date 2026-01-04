"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navigation from "./Navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-[#1a1a2e] text-white sticky top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? "shadow-lg shadow-black/20" : ""
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
            aria-label="Menéame - Ir al inicio"
          >
            <Image
              src="/brand/logo-white.svg"
              alt="Menéame"
              width={140}
              height={28}
              priority // Logo est LCP potentiel
              className="h-7 w-auto"
            />
          </Link>

          {/* Navigation principale */}
          <Navigation />

          {/* Actions utilisateur */}
          <div className="flex items-center gap-3">
            <Link
              href="/buscar"
              className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-105"
              aria-label="Buscar"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </Link>
            <Link
              href="/enviar"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#E35614] hover:bg-[#c94a10] rounded-lg font-medium text-sm transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Enviar historia
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
