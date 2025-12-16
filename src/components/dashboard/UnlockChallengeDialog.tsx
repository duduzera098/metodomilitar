"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface UnlockChallengeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  userName: string;
}

export function UnlockChallengeDialog({ isOpen, onOpenChange, userName }: UnlockChallengeDialogProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === "module-5");

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-screen h-screen max-w-none max-h-none rounded-none bg-black text-white p-0 overflow-hidden border-0">
        <AlertDialogTitle className="sr-only">Desbloquear Desafio de 7 Dias</AlertDialogTitle>
        <AlertDialogDescription className="sr-only">
          Uma oferta especial para desbloquear o módulo do Desafio de 7 Dias e transformar suas noites de sono.
        </AlertDialogDescription>

        {placeholder && (
          <Image
            src={placeholder.imageUrl}
            alt="Módulo bloqueado"
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"
        >
          <X className="h-6 w-6" />
          <span className="sr-only">Fechar</span>
        </Button>

        <div className="relative z-10 flex flex-col justify-center items-center h-full w-full text-center p-4 sm:p-8 space-y-4">
           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white drop-shadow-lg">
            7 dias. 7 noites.
            <br />
            <span className="text-yellow-400">A primeira semana em que você volta a dormir de verdade.</span>
          </h1>

          <p className="max-w-2xl text-neutral-300 text-sm sm:text-base lg:text-lg">
            {userName ? `${userName}, você` : "Você"} já sabe como é ruim rolar na cama, ver as horas passando e sentir a ansiedade da noite chegar. Mas e se você finalmente pudesse acordar renovado(a)?
          </p>

          <div className="bg-white/10 border border-white/20 rounded-lg p-4 max-w-md w-full text-left">
              <ul className="space-y-2 text-sm sm:text-base">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-yellow-400 flex-shrink-0" /> Dormir mais rápido, sem esforço.</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-yellow-400 flex-shrink-0" /> Acordar com energia real.</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-yellow-400 flex-shrink-0" /> Mente tranquila e corpo descansado.</li>
              </ul>
          </div>
          
          <p className="text-xs sm:text-sm text-neutral-400 italic">Milhares já passaram por esse desafio. E funcionou.</p>

          <Link href="https://pay.cakto.com.br/32swn5d_577400" target="_blank" rel="noopener noreferrer" className="w-full max-w-sm">
            <Button className="w-full bg-yellow-400 text-black font-bold text-lg py-6 rounded-lg shadow-lg shadow-yellow-400/20 transition-transform duration-200 ease-in-out hover:scale-105 hover:bg-yellow-300">
                Clique para desbloquear
                <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
          
          <p className="text-xs text-neutral-500">Acesso exclusivo para membros com upgrade.</p>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
