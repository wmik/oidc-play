import type { Route } from './+types/oauth.token.introspect';
import type {
  Oauth2IntrospectionRequest,
  Oauth2IntrospectionResponse
} from '~/auth/type';

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let body = Object.fromEntries(formData) as unknown;
  let { token } = body as Oauth2IntrospectionRequest;

  if (!token) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description: 'Missing required parameter `token`'
      },
      { status: 400 }
    );
  }

  // Here you would typically validate the token and return its introspection.
  // For simplicity, we will just return a dummy response.

  let response: Oauth2IntrospectionResponse = {
    active: true,
    client_id: 'dummy-client-id',
    scope: 'read write',
    token_type: 'Bearer',
    exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
    iat: Math.floor(Date.now() / 1000),
    sub: 'dummy-subject',
    jti: 'dummy-jti'
  };

  return Response.json(response);
}
