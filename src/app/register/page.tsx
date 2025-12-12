import AuthLayout from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cadastro | Nexus Membership',
  description: 'Crie sua conta na plataforma Nexus Membership.',
};


export default function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}
