import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { type Module } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
}

export function ModuleCard({ module }: ModuleCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === module.id);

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

      <CardContent className="relative z-10 mt-auto flex flex-col justify-end p-6 text-white space-y-4">
        <div>
          <p className="font-semibold text-primary text-sm">{module.subtitle}</p>
          <h3 className="font-headline text-3xl font-bold leading-tight">{module.title}</h3>
        </div>
        <p className="flex-grow text-base font-light text-foreground/70">{module.description}</p>
        <Button className="mt-4 w-full bg-primary py-6 text-lg font-bold text-primary-foreground transition-all hover:bg-primary/90 group-hover:scale-105">
          Acessar Módulo
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </CardContent>
    </Card>
  );
}
