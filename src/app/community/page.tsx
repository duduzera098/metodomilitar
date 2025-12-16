'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Users, Hourglass } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="flex min-h-[calc(100vh-128px)] w-full items-center justify-center bg-gradient-to-b from-black to-[#0D1B2A] p-4 text-white">
      <div className="container mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
        
        {/* Cabeçalho */}
        <div className="mb-12">
            <div className="flex justify-center items-center mb-4">
                <div className="p-3 bg-yellow-400/10 rounded-full border border-yellow-400/20">
                    <Users className="h-8 w-8 text-yellow-400" />
                </div>
            </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Comunidade
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-neutral-400">
            Nosso ponto de encontro para aprendizado e troca de ideias.
          </p>
        </div>

        {/* Card Central */}
        <Card className="w-full max-w-2xl bg-black/30 border border-white/10 shadow-2xl shadow-blue-900/20 rounded-2xl backdrop-blur-sm">
            <CardContent className="p-8 sm:p-12 text-center">
                <div className="flex justify-center items-center mb-6">
                    <div className="p-3 bg-yellow-400/10 rounded-full">
                        <Hourglass className="h-7 w-7 text-yellow-400" />
                    </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Estamos preparando algo <span className="text-yellow-400">incrível</span> para você!
                </h2>
                <p className="mt-4 text-neutral-300 md:text-lg">
                    Em breve, você poderá se conectar, tirar dúvidas e compartilhar experiências.
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
