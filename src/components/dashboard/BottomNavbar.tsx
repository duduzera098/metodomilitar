'use client';

import { Moon, Gift, Users, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Principal', icon: Moon },
  { href: '/bonus', label: 'Bônus', icon: Gift },
  { href: '/community', label: 'Comunidade', icon: Users },
  { href: '/settings', label: 'Configurações', icon: Settings },
];

export function BottomNavbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-16 w-full border-t border-[#1A1A1A] bg-[#0B0B0B]">
      <div className="mx-auto flex h-full max-w-md items-center justify-evenly">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          // Special case for dashboard to avoid being active for all sub-routes
          const isStrictActive = item.href === '/dashboard' ? pathname === item.href : isActive;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="group flex flex-grow flex-col items-center justify-center text-center transition-transform duration-200 ease-in-out active:scale-95"
            >
              <div className="relative">
                <item.icon
                  className={`h-6 w-6 transition-colors duration-200 ${
                    isStrictActive ? 'text-yellow-400' : 'text-[#8A8A8A]'
                  }`}
                  strokeWidth={isStrictActive ? 2.5 : 2}
                />
                {isStrictActive && (
                  <div className="absolute -inset-2 rounded-full bg-yellow-400 opacity-20 blur-lg"></div>
                )}
              </div>
              <span
                className={`mt-1 text-xs font-medium transition-colors duration-200 ${
                  isStrictActive ? 'text-yellow-400' : 'text-[#9A9A9A]'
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
