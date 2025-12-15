'use client';

import { useState } from 'react';
import { Moon, CheckSquare, Gift, MessageSquare, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Principal', icon: Moon },
  { href: '#', label: 'Concluídos', icon: CheckSquare },
  { href: '#', label: 'Bônus', icon: Gift },
  { href: '#', label: 'Comunidade', icon: MessageSquare },
  { href: '#', label: 'Configurações', icon: Settings },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 w-full border-t border-[#1A1A1A] bg-[#0B0B0B] md:hidden">
      <div className="mx-auto flex h-full max-w-md items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex flex-grow flex-col items-center justify-center text-center transition-transform duration-200 ease-in-out active:scale-95"
            >
              <div className="relative">
                <item.icon
                  className={`h-6 w-6 transition-colors duration-200 ${
                    isActive ? 'text-[hsl(var(--primary))]' : 'text-[#8A8A8A]'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {isActive && (
                  <div className="absolute -inset-2 rounded-full bg-[hsl(var(--primary))] opacity-20 blur-lg"></div>
                )}
              </div>
              <span
                className={`mt-1 text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#9A9A9A]'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
