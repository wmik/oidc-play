import type { Route } from './+types/oauth.token';
import type { Oauth2TokenRequest, Oauth2TokenResponse } from '~/auth/type';
import { generateToken } from '~/auth/oauth2.server';

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let body = Object.fromEntries(formData) as unknown;
  let { grant_type, client_id, code, code_verifier, redirect_uri, scope } =
    body as Oauth2TokenRequest;

  if (!grant_type || !client_id || !redirect_uri || !code) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description:
          'Missing required parameters. Must provide `code`, `grant_type`, `client_id`, and `redirect_uri`'
      },
      { status: 400 }
    );
  }

  if (grant_type !== 'authorization_code') {
    return Response.json(
      {
        error: 'unsupported_grant_type',
        error_description: 'The grant type is not supported'
      },
      { status: 400 }
    );
  }

  // Here you would typically validate the client_id and client_secret
  // and exchange the authorization code for an access token.
  // For simplicity, we will just return a dummy access token.

  let access_token = generateToken(256);
  let refresh_token = generateToken(64);
  let expires_in = 3600; // 1 hour
  let response: Oauth2TokenResponse = {
    access_token,
    refresh_token,
    token_type: 'Bearer',
    expires_in,
    scope
  };

  return Response.json(response);
}
