'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Download, CheckCircle } from 'lucide-react';

export default function ModuleOnePage() {

  return (
    <div className="w-full bg-black text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 md:gap-8 lg:gap-12">
          
          {/* Coluna Esquerda */}
          <div className="md:col-span-2 mb-8 md:mb-0">
            <Card className="flex flex-col h-full bg-stone-950/50 border border-yellow-500/20 shadow-xl shadow-yellow-900/10 rounded-2xl overflow-hidden">
              <CardContent className="relative flex-grow flex flex-col p-6">
                <div className="absolute top-4 left-4">
                    <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                        eBook oficial
                    </span>
                </div>
                <div className="relative flex-grow w-full aspect-[2/2.5] my-12">
                  <Image
                    src="https://i.imgur.com/iiBhE3u.jpeg"
                    alt="Capa do eBook O Código do Sono"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 80vw, 30vw"
                  />
                </div>
                <Link href="https://heyzine.com/flip-book/910b9a0b14.html" target="_blank" rel="noopener noreferrer" className="mt-auto">
                    <Button className="w-full bg-yellow-400 text-black font-bold text-lg py-6 rounded-lg shadow-lg shadow-yellow-400/20 transition-transform duration-200 ease-in-out hover:scale-[1.02] hover:bg-yellow-300">
                    <Download className="mr-3 h-5 w-5" />
                    Baixar agora
                    </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Coluna Direita */}
          <div className="md:col-span-3 flex flex-col gap-8">
            <Card className="bg-stone-950/50 border-white/10 shadow-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">Sobre o eBook</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-neutral-300 text-base">
                  &quot;O Código do Sono&quot; é o guia definitivo para você que busca noites de sono reparadoras e dias com mais energia. Este eBook condensa as estratégias e táticas mais eficazes do Método Sono Militar, transformando a ciência do sono em um passo a passo simples e prático para você dominar suas noites e reconquistar sua qualidade de vida.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-stone-950/50 border-white/10 shadow-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">O que você vai aprender</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  <li className="flex items-center text-neutral-300 text-base">
                    <CheckCircle className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                    Os 5 pilares de um sono perfeito e como aplicá-los.
                  </li>
                  <li className="flex items-center text-neutral-300 text-base">
                    <CheckCircle className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                    Técnicas de respiração para adormecer em minutos.
                  </li>
                  <li className="flex items-center text-neutral-300 text-base">
                    <CheckCircle className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                    Como criar um ambiente que induz ao sono profundo.
                  </li>
                  <li className="flex items-center text-neutral-300 text-base">
                    <CheckCircle className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                    Protocolos para eliminar a ansiedade noturna.
                  </li>
                   <li className="flex items-center text-neutral-300 text-base">
                    <CheckCircle className="h-5 w-5 mr-3 text-yellow-400 flex-shrink-0" />
                    Ajustes de rotina para regular seu relógio biológico.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
