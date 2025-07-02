import type {
  Oauth2RevocationRequest,
  Oauth2RevocationResponse
} from '~/auth/type';
import type { Route } from './+types/oauth.token.revoke';

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let body = Object.fromEntries(formData) as unknown;
  let { token } = body as Oauth2RevocationRequest;

  if (!token) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description: 'Missing required parameter `token`'
      },
      { status: 400 }
    );
  }

  // Here you would typically revoke the token.
  // For simplicity, we will just return a success response.
  let response: Oauth2RevocationResponse = {
    success: true
  };
  // In a real implementation, you would also handle the case where the token
  // is not found or already revoked, and return an appropriate error response.
  return Response.json(response);
}
