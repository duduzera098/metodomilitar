import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { type Module } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Lock } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
  index: number;
}

export function ModuleCard({ module, index }: ModuleCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === module.id);

  // Módulo 5 (índice 4) terá o design de "bloqueado"
  if (index === 4) {
    return (
      <Card className="group relative flex aspect-[2/3] w-full transform-gpu flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-yellow-600/30 bg-black shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-yellow-500/80 hover:shadow-2xl hover:shadow-yellow-500/10">
        {/* Fundo com blur e gradiente */}
        <div className="absolute inset-0 z-0">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-blue-950/60 to-black/70 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05)_0%,_transparent_60%)] opacity-50" />
        </div>

        {/* Conteúdo Central: Cadeado, Botão e Badge */}
        <div className="relative z-10 flex flex-col items-center justify-center space-y-4 text-center text-white px-4">
          {/* Badge CTRL */}
          <div className="absolute -top-20 right-0 rounded-md border border-gray-600 bg-gray-800/50 px-2 py-1 text-xs font-mono text-gray-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            CTRL
          </div>

          {/* Ícone de Cadeado */}
          <div className="relative animate-pulse">
            <Lock
              className="h-10 w-10 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
              strokeWidth={1.5}
            />
          </div>

          {/* Botão de Desbloqueio */}
          <Button className="w-full max-w-[90%] bg-yellow-400 py-2.5 text-sm font-bold text-black transition-all hover:bg-yellow-300 hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] group-hover:scale-105">
            Clique para desbloquear
          </Button>
        </div>
      </Card>
    );
  }

  // Cards normais para os outros módulos
  return (
    <Card className="group relative flex aspect-[2/3] w-full transform-gpu flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-card shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-primary hover:shadow-2xl hover:shadow-primary/20">
      <div className="absolute inset-0 z-0">
        {placeholder && (
          <Image
            src={placeholder.imageUrl}
            alt={placeholder.description}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={placeholder.imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
      </div>

      <CardContent className="relative z-10 mt-auto flex flex-col justify-end p-4 text-white space-y-2">
        <Button className="mt-2 w-full bg-primary py-3 text-base font-bold text-primary-foreground transition-all hover:bg-primary/90 group-hover:scale-105">
          Aula {String(index + 1).padStart(2, '0')}
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </CardContent>
    </Card>
  );
}
