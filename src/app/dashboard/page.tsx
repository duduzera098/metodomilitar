import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { ModuleCard } from "@/components/dashboard/ModuleCard";
import { modules } from "@/lib/data";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | Método Sono Militar',
  description: 'Sua área de membros exclusiva.',
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl font-headline">
            Seu Portal para o Conhecimento
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground">
            Explore nossos módulos exclusivos e acelere sua jornada de aprendizado.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:gap-12">
          {modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </main>
      <footer className="py-12">
        <div className="text-center text-muted-foreground">
          © {new Date().getFullYear()} Método Sono Militar. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
