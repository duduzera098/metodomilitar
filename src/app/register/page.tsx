import AuthLayout from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cadastro | Método Sono Militar',
  description: 'Crie sua conta na plataforma Método Sono Militar.',
};


export default function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}
