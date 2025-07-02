import type { Route } from './+types/auth.callback';

export function loader({ request }: Route.LoaderArgs) {
  let url = new URL(request.url);
  let { code, state } = Object.fromEntries(url.searchParams);

  if (!code) {
    return Response.json(
      {
        error: 'invalid_request',
        error_description: 'Missing required parameter `code`'
      },
      { status: 400 }
    );
  }

  // Here you would typically validate the code and exchange it for tokens.
  // For simplicity, we will just return a dummy response.

  return Response.json({
    message: 'Authorization successful',
    code,
    state
  });
}
