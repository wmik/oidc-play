import type { Route } from './+types/_index';
import { Link } from 'react-router';
import {
  LoginLink,
  RegisterLink
} from '@kinde-oss/kinde-auth-react/components';
import { KindeProvider } from '@kinde-oss/kinde-auth-react';
import { useEffect, useState } from 'react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'OIDC Playground' },
    {
      name: 'description',
      content: 'OIDC Playground - OpenID Connect Playground'
    }
  ];
}

export default function Home() {
  let [origin, setOrigin] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  return (
    // <KindeProvider
    //   clientId={import.meta.env.VITE_KINDE_CLIENT_ID}
    //   domain={import.meta.env.VITE_KINDE_DOMAIN}
    //   logoutUri={origin}
    //   redirectUri={origin}
    // >
    <article className="flex flex-col items-center mt-48 gap-10">
      <h1 className="text-8xl font-semibold max-w-4xl text-center">
        Open ID Connect Playground
      </h1>

      <p className="flex gap-4 items-center">
        <LoginLink isCreateOrg>Login</LoginLink>
        <small className="text-gray-500">or</small>
        <RegisterLink isCreateOrg>Register</RegisterLink>
      </p>
    </article>
    // </KindeProvider>
  );
}
