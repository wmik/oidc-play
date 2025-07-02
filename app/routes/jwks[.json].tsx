import { generateJWKS } from '~/auth/oauth2.server';

export async function loader() {
  return Response.json(generateJWKS());
}
