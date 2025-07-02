import type { Route } from './+types/register';
import { RegistrationForm } from '~/components/registration-form';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Register - OIDC Playground' },
    {
      name: 'description',
      content: 'Register on OIDC Playground - OpenID Connect Playground'
    }
  ];
}

export default function RegisterPage() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <RegistrationForm />
      </div>
    </div>
  );
}
