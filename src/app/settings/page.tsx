'use client';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, User, Info, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out: ', error);
      toast({
        title: 'Erro',
        description: 'Não foi possível fazer logout. Tente novamente.',
        variant: 'destructive',
      });
    }
  };

  const lastUpdateDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Cabeçalho */}
        <div className="mb-12 text-center">
          <div className="flex justify-center items-center mb-4">
            <div className="p-3 bg-blue-500/10 rounded-full border border-blue-500/20">
              <Settings className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Configurações
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-neutral-400">
            Gerencie suas preferências e configurações
          </p>
        </div>

        {/* Cards de Seção */}
        <div className="space-y-8">
          
          {/* Seção: Perfil */}
          <Card className="bg-stone-950/50 border border-white/10 shadow-lg rounded-2xl">
            <CardHeader className="flex flex-row items-center gap-4">
              <User className="h-6 w-6 text-blue-400" />
              <CardTitle className="text-xl font-bold text-white mb-0">Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
                <div className="flex justify-between items-center text-neutral-300">
                    <span>Usuário Logado:</span>
                    <span className="font-medium text-white">{user?.email || 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center text-neutral-300">
                    <span>Situação:</span>
                    {user ? (
                        <Badge className="bg-green-500/20 border-green-500/50 text-green-400">
                            <span className="relative flex h-2 w-2 mr-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Conectado
                        </Badge>
                    ) : (
                        <Badge variant="destructive">
                             <span className="relative flex h-2 w-2 mr-2">
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            Desconectado
                        </Badge>
                    )}
                </div>
            </CardContent>
          </Card>

          {/* Seção: Informações */}
          <Card className="bg-stone-950/50 border border-white/10 shadow-lg rounded-2xl">
            <CardHeader className="flex flex-row items-center gap-4">
              <Info className="h-6 w-6 text-blue-400" />
              <CardTitle className="text-xl font-bold text-white mb-0">Informações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
                <div className="flex justify-between items-center text-neutral-300">
                    <span>Versão do aplicativo:</span>
                    <span className="font-medium text-white">1.0.0</span>
                </div>
                <div className="flex justify-between items-center text-neutral-300">
                    <span>Última atualização:</span>
                    <span className="font-medium text-white">{lastUpdateDate}</span>
                </div>
            </CardContent>
          </Card>
        </div>

        {/* Botão de Logout */}
        <div className="mt-16 text-center">
            <Button 
                onClick={handleLogout}
                variant="outline"
                className="w-full max-w-sm bg-transparent border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/70 font-bold text-lg py-6 rounded-lg"
            >
                <LogOut className="mr-3 h-5 w-5" />
                Sair da Conta
            </Button>
        </div>
      </div>
    </div>
  );
}
