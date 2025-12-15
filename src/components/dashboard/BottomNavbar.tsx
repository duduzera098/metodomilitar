'use client';

import { useState } from 'react';
import { Home, Gift, MessageSquare, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Principal', icon: Home },
  { href: '#', label: 'Bônus', icon: Gift },
  { href: '#', label: 'Comunidade', icon: MessageSquare },
  { href: '#', label: 'Ajustes', icon: Settings },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 w-full border-t border-gray-800 bg-black md:hidden">
      <div className="mx-auto flex h-full max-w-md items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex flex-grow flex-col items-center justify-center text-center transition-transform duration-200 ease-in-out active:scale-95"
            >
              <item.icon
                className={`h-6 w-6 transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-gray-500'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`mt-1 text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-gray-400'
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
