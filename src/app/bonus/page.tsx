'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, FileText, CheckSquare, Gift } from 'lucide-react';
import Link from 'next/link';

const bonusContent = [
    {
        icon: FileText,
        title: 'Bônus 1 — Planilha Semanal Do Sono',
        description: 'Um guia prático para consultar quando você mais precisa de uma noite de sono reparadora.',
        link: 'https://www.notion.so/e5713f50b844490eb4dc7f30ff57bba6?v=f8042abd513a44ba84d2b1af587dfd69',
    },
    {
        icon: CheckSquare,
        title: 'Bônus 2 — Checklist Diário Do Sono Profundo',
        description: 'Uma lista de verificação diária para garantir que você siga os rituais que levam a um sono de qualidade.',
        link: 'https://www.notion.so/Checklist-Di-rio-do-Sono-9750a99cf05b46aca3f2f5592613b817',
    }
]

export default function BonusPage() {
  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
            <div className="flex justify-center items-center mb-4">
                <div className="p-3 bg-yellow-400/10 rounded-full border border-yellow-400/20">
                    <Gift className="h-8 w-8 text-yellow-400" />
                </div>
            </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            BÔNUS
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-neutral-400">
            Conteúdos exclusivos que ampliam seus resultados e tornam sua experiência ainda mais completa.
          </p>
        </div>

        {/* Cards de Bônus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bonusContent.map((bonus, index) => (
                <Card key={index} className="bg-stone-950/50 border border-yellow-500/20 shadow-xl shadow-yellow-900/10 rounded-2xl flex flex-col transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-yellow-400/20">
                    <CardHeader className="items-center text-center">
                        <div className="p-4 bg-yellow-400/10 rounded-full mb-4">
                            <bonus.icon className="h-8 w-8 text-yellow-400" />
                        </div>
                        <CardTitle className="text-xl font-bold text-white">{bonus.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow text-center">
                        <CardDescription className="text-neutral-300 flex-grow mb-6">
                            {bonus.description}
                        </CardDescription>
                        <div className="mb-6">
                            <Badge variant="outline" className="border-yellow-400/50 text-yellow-400">Conteúdo exclusivo</Badge>
                        </div>
                        <Link href={bonus.link} target="_blank" rel="noopener noreferrer" className="mt-auto">
                            <Button className="w-full bg-yellow-400 text-black font-bold text-lg py-5 rounded-lg shadow-lg shadow-yellow-400/20 transition-transform duration-200 ease-in-out hover:scale-105 hover:bg-yellow-300">
                                Acessar bônus
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
