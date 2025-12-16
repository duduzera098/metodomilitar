import { type ReactNode } from 'react';
import { BottomNavbar } from '@/components/dashboard/BottomNavbar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';

export default function CommunityLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-lg">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/dashboard">
                <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
                </Button>
            </Link>
            <div className="flex items-center gap-4">
                <Logo />
            </div>
        </div>
      </header>
      <main className="pb-24">{children}</main>
      <BottomNavbar />
    </div>
  );
}
