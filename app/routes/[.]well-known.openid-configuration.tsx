import type { Route } from './+types/[.]well-known.openid-configuration';

export async function loader({ request }: Route.LoaderArgs) {
  let url = new URL(request.url);
  const issuer = url.origin;

  return Response.json({
    issuer: `${issuer}`,
    authorization_endpoint: `${issuer}/oauth/authorize`,
    token_endpoint: `${issuer}/oauth/token`,
    revocation_endpoint: `${issuer}/oauth/revoke`,
    introspection_endpoint: `${issuer}/oauth/introspect`,
    end_session_endpoint: `${issuer}/oauth/logout`,
    registration_endpoint: `${issuer}/oauth/register`,
    device_authorization_endpoint: `${issuer}/oauth/device`,
    grant_types_supported: [
      'authorization_code',
      // 'implicit',
      // 'password',
      // 'client_credentials',
      'refresh_token'
    ],
    token_endpoint_auth_methods_supported: [
      'client_secret_basic',
      'client_secret_post',
      'client_secret_jwt',
      'private_key_jwt',
      'none'
    ],
    token_endpoint_auth_signing_alg_values_supported: ['RS256', 'ES256'],
    code_challenge_methods_supported: ['S256', 'plain'],
    device_code_lifetime: 1800,
    authorization_code_lifetime: 300,
    access_token_lifetime: 3600,
    refresh_token_lifetime: 1209600,
    id_token_lifetime: 3600,
    userinfo_signing_alg_values_supported: ['RS256', 'ES256'],
    userinfo_encryption_alg_values_supported: ['RSA-OAEP', 'A256GCM'],
    userinfo_encryption_enc_values_supported: ['A128CBC-HS256', 'A256GCM'],
    userinfo_endpoint: `${issuer}/oauth/userinfo`,
    jwks_uri: `${issuer}/oauth/jwks`,
    response_types_supported: ['code', 'token', 'id_token'],
    subject_types_supported: ['public', 'pairwise'],
    id_token_signing_alg_values_supported: ['RS256'],
    scopes_supported: [
      'openid',
      'profile',
      'email',
      'address',
      'phone',
      'offline_access'
    ],
    claims_supported: ['sub', 'name', 'email', 'picture'],
    prompt_values_supported: [
      'none',
      'login',
      'consent'
      // 'select_account',
      // 'create_account'
    ],
    request_parameter_supported: true,
    request_uri_parameter_supported: true,
    require_request_uri_registration: true,
    service_documentation: `${issuer}/docs`,
    claims_parameter_supported: true,
    backchannel_logout_supported: true,
    backchannel_logout_session_supported: true,
    frontchannel_logout_supported: true,
    frontchannel_logout_session_supported: true,
    check_session_iframe: `${issuer}/oauth/check_session`,
    end_session_iframe: `${issuer}/oauth/end_session`,
    introspection_endpoint_auth_methods_supported: [
      'client_secret_basic',
      'client_secret_post',
      'client_secret_jwt',
      'private_key_jwt',
      'none'
    ],
    introspection_endpoint_auth_signing_alg_values_supported: [
      'RS256',
      'ES256'
    ],
    device_code_endpoint_auth_methods_supported: [
      'client_secret_basic',
      'client_secret_post',
      'client_secret_jwt',
      'private_key_jwt',
      'none'
    ],
    device_code_endpoint_auth_signing_alg_values_supported: ['RS256', 'ES256'],
    request_object_signing_alg_values_supported: ['RS256', 'ES256'],
    request_object_encryption_alg_values_supported: ['RSA-OAEP', 'A256GCM'],
    request_object_encryption_enc_values_supported: [
      'A128CBC-HS256',
      'A256GCM'
    ],
    authorization_details_supported: true,
    claims_locales_supported: ['en', 'fr', 'de'],
    ui_locales_supported: ['en', 'fr', 'de'],
    service_endpoints: {
      authorization: `${issuer}/oauth/authorize`,
      token: `${issuer}/oauth/token`,
      userinfo: `${issuer}/oauth/userinfo`,
      jwks: `${issuer}/oauth/jwks`,
      revocation: `${issuer}/oauth/revoke`,
      introspection: `${issuer}/oauth/introspect`,
      registration: `${issuer}/oauth/register`,
      device: `${issuer}/oauth/device`,
      logout: `${issuer}/oauth/logout`,
      check_session: `${issuer}/oauth/check_session`,
      end_session: `${issuer}/oauth/end_session`
    }
  });
}
