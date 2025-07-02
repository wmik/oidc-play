import type { Route } from './+types/oauth.authorize';
import type { Oauth2AuthorizeRequest } from '~/auth/type';
import { ConsentForm } from '~/components/consent-form';

export async function action({ request }: Route.ActionArgs) {
  let url = new URL(request.url);
  let body = Object.fromEntries(url.searchParams) as unknown;
  let { response_type, client_id, redirect_uri } =
    body as Oauth2AuthorizeRequest;

  if (!response_type || !client_id || !redirect_uri) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description:
          'Missing required parameters. Must provide `response_type`, `client_id`, and `redirect_uri`'
      },
      { status: 400 }
    );
  }

  // TODO:
  // - Save consent in the database

  url.pathname = '/oauth/authorize';
  url.searchParams.set('prompt', 'none');

  return Response.redirect(url.toString(), 302);
}

export async function loader({ request }: Route.LoaderArgs) {
  let url = new URL(request.url);
  let body = Object.fromEntries(url.searchParams) as unknown;
  let { response_type, client_id, redirect_uri, scope, state, prompt } =
    body as Oauth2AuthorizeRequest;

  if (!response_type || !client_id || !redirect_uri) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description:
          'Missing required parameters. Must provide `response_type`, `client_id`, and `redirect_uri`'
      },
      { status: 400 }
    );
  }

  if (prompt !== 'none') {
    return Response.json(
      {
        response_type,
        client_id,
        redirect_uri,
        scope,
        state,
        prompt
      },
      { status: 200 }
    );
  }
}

export default function AuthorizationPage({}: Route.ComponentProps) {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <ConsentForm />
      </div>
    </div>
  );
}
