import type { ReactNode } from 'react';
import { Logo } from '@/components/shared/Logo';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--secondary))_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="rounded-xl border border-border bg-card/50 p-8 shadow-2xl shadow-primary/10 backdrop-blur-lg mt-0">
          {children}
        </div>
      </div>
    </main>
  );
}
