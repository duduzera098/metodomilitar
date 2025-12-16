"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import { modules } from "@/lib/data";
import { BottomNavbar } from "@/components/dashboard/BottomNavbar";
import { UnlockChallengeDialog } from "@/components/dashboard/UnlockChallengeDialog";

export default function DashboardPage() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("");
  const [userName, setUserName] = useState("");
  const [isUnlockDialogOpen, setIsUnlockDialogOpen] = useState(false);

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      setGreeting("Bom dia");
    } else if (currentHour < 18) {
      setGreeting("Boa tarde");
    } else {
      setGreeting("Boa noite");
    }

    if (user?.displayName) {
      setUserName(user.displayName.split(' ')[0]);
    } else if (user?.email) {
      setUserName(user.email.split('@')[0]);
    }
  }, [user]);

  const handleModuleClick = (index: number) => {
    if (index === 4) { // 5º módulo
      setIsUnlockDialogOpen(true);
    }
    // Adicionar navegação para outros módulos aqui se necessário
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 pb-24">
        <div className="mb-12 text-center">
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl font-headline">
            {greeting && userName ? `${greeting}, ${userName}` : "Seu Portal para o Conhecimento"}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-md text-muted-foreground">
            Bem-vindo(a) de volta ao Método Sono Militar. Explore nossas aulas.
          </p>
        </div>

        <div className="grid grid-cols-2 justify-items-center gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-6">
          {modules.map((module, index) => (
            <div key={module.id} className="w-full" onClick={() => handleModuleClick(index)}>
              <ModuleCard module={module} index={index} />
            </div>
          ))}
        </div>
      </main>
      <footer className="py-12 pb-32">
        <div className="text-center text-muted-foreground">
          © {new Date().getFullYear()} Método Sono Militar. Todos os direitos reservados.
        </div>
      </footer>
      <BottomNavbar />
      <UnlockChallengeDialog 
        isOpen={isUnlockDialogOpen}
        onOpenChange={setIsUnlockDialogOpen}
        userName={userName}
      />
    </div>
  );
}
