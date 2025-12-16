'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlayCircle } from 'lucide-react';

const VideoCard = ({ title, videoId }: { title: string; videoId?: string }) => (
  <div>
    <Card className="bg-stone-950/50 border-white/10 shadow-lg rounded-2xl overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-video w-full bg-stone-900">
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          ) : (
            <div className="flex items-center justify-center h-full relative group">
              <PlayCircle className="h-20 w-20 text-white/50 group-hover:text-white/80 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
    <p className="mt-3 text-sm text-neutral-400">{title}</p>
  </div>
);

export default function ModuleTwoPage() {
  return (
    <div className="w-full bg-black text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Cabeçalho */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            ENTENDENDO O SONO
          </h1>
          <p className="mt-2 text-lg text-neutral-400">
            Descubra os segredos por trás de uma noite de sono perfeita e como os ciclos biológicos afetam sua energia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Coluna Esquerda (Vídeos) */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-8">
              <VideoCard title="Vídeo 1 — Introdução aos ciclos do sono" videoId="RqLWkYz8j18" />
              <VideoCard title="Vídeo 2 — O papel da melatonina" videoId="0FVaGM8LjkM" />
              <VideoCard title="Vídeo 3 — Arquitetura do Sono REM e NREM" videoId="IIvm1FjAYog" />
            </div>
          </div>

          {/* Coluna Direita (Card Informativo) */}
          <div className="lg:col-span-1">
             <Card className="bg-stone-950/50 border-white/10 shadow-lg rounded-2xl sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white">Sobre este módulo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-neutral-300 text-base">
                  Neste módulo, mergulhamos fundo na ciência do sono. Você entenderá como seu corpo funciona durante a noite, o que são os ciclos de sono e por que eles são cruciais para sua saúde física e mental. O conhecimento adquirido aqui é a base para aplicar as técnicas avançadas do método e transformar suas noites de uma vez por todas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
