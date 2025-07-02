import type { Route } from './+types/oauth.authorize';
import type { Oauth2AuthorizeRequest } from '~/auth/type';
import { generateCode } from '~/auth/oauth2.server';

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

  // TODO: Validate client

  if (prompt !== 'none') {
    url.pathname = prompt === 'consent' ? '/consent' : '/login';
    return Response.redirect(url.toString(), 302);
  }

  switch (response_type) {
    case 'code':
      let code = generateCode(64);
      let destination = new URL(redirect_uri);

      destination.searchParams.set('code', code);

      if (state) {
        destination.searchParams.set('state', state);
      }

      return Response.redirect(destination.toString(), 302);
    default:
      return Response.json(
        {
          error: 'unsupported_response_type',
          error_description: 'The response type is not supported'
        },
        { status: 400 }
      );
  }
}
