"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import { modules } from "@/lib/data";
import { BottomNavbar } from "@/components/dashboard/BottomNavbar";

export default function DashboardPage() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      setGreeting("Bom dia");
    } else if (currentHour < 18) {
      setGreeting("Boa tarde");
    } else {
      setGreeting("Boa noite");
    }

    if (user?.email) {
      setUserName(user.email.split('@')[0]);
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl font-headline">
            {greeting && userName ? `${greeting}, ${userName}` : "Seu Portal para o Conhecimento"}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-md text-muted-foreground">
            Bem-vindo(a) de volta ao Método Sono Militar. Explore nossas aulas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:gap-12">
          {modules.map((module, index) => (
            <ModuleCard key={module.id} module={module} index={index} />
          ))}
        </div>
      </main>
      <footer className="py-12 pb-24 md:pb-12">
        <div className="text-center text-muted-foreground">
          © {new Date().getFullYear()} Método Sono Militar. Todos os direitos reservados.
        </div>
      </footer>
      <DashboardHeader />
      <BottomNavbar />
    </div>
  );
}
