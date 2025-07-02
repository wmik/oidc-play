export type AuthorizationCode = {
  code: string;
  client_id: string;
  redirect_uri: string;
  scope?: string;
  state?: string;
  expires_at: number;
  created_at: number;
};

export type AccessToken = {
  access_token: string;
  client_id: string;
  user_id?: string;
  scope?: string;
  expires_at: number;
  created_at: number;
  token_type?: string;
  refresh_token?: string;
  refresh_expires_at?: number;
  additional_metadata?: Record<string, any>;
};

export type RefreshToken = {
  refresh_token: string;
  client_id: string;
  user_id?: string;
  scope?: string;
  expires_at: number;
  created_at: number;
  additional_metadata?: Record<string, any>;
};

export type User = {
  id: string;
  username: string;
  email?: string;
  email_verified?: boolean;
  phone_number?: string;
  phone_number_verified?: boolean;
  given_name?: string;
  family_name?: string;
  middle_name?: string;
  nickname?: string;
  preferred_username?: string;
  profile?: string;
  picture?: string;
  website?: string;
  updated_at?: number;
  locale?: string;
  zoneinfo?: string;
  [key: string]: any;
};

export type Oauth2Error = {
  error: string;
  error_description?: string;
  error_uri?: string;
  state?: string;
};

export type Oauth2Response = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
  id_token?: string;
  code?: string;
  state?: string;
  error?: string;
  error_description?: string;
  error_uri?: string;
};

export type Oauth2AuthorizeRequest = {
  response_type: string;
  client_id: string;
  redirect_uri: string;
  scope?: string;
  state?: string;
  code_challenge?: string;
  code_challenge_method?: string;
  prompt?: string;
  login_hint?: string;
  acr_values?: string;
  max_age?: number;
  ui_locales?: string;
  nonce?: string;
  display?: string;
  request?: string;
  request_uri?: string;
  client_notification_token?: string;
  claims?: string;
  client_id_issued_at?: number;
  client_secret_expires_at?: number;
  client_authentication_methods?: string[];
  additional_parameters?: Record<string, any>;
};

export type Oauth2TokenRequest = {
  grant_type: string;
  client_id: string;
  client_secret?: string;
  code?: string;
  redirect_uri?: string;
  code_verifier?: string;
  refresh_token?: string;
  scope?: string;
  client_assertion?: string;
  client_assertion_type?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2TokenResponse = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
  id_token?: string;
  error?: string;
  error_description?: string;
  error_uri?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientCredentialsRequest = {
  grant_type: 'client_credentials';
  client_id: string;
  client_secret?: string;
  scope?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientCredentialsResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2RefreshTokenRequest = {
  grant_type: 'refresh_token';
  client_id: string;
  client_secret?: string;
  refresh_token: string;
  scope?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2RefreshTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2IntrospectionRequest = {
  token: string;
  token_type_hint?: 'access_token' | 'refresh_token';
  client_id?: string;
  client_secret?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2IntrospectionResponse = {
  active: boolean;
  client_id?: string;
  username?: string;
  scope?: string;
  exp?: number;
  iat?: number;
  nbf?: number;
  sub?: string;
  aud?: string | string[];
  iss?: string;
  jti?: string;
  token_type?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2RevocationRequest = {
  token: string;
  token_type_hint?: 'access_token' | 'refresh_token';
  client_id?: string;
  client_secret?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2RevocationResponse = {
  success: boolean;
  error?: string;
  error_description?: string;
  error_uri?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2DiscoveryDocument = {
  issuer: string;
  authorization_endpoint: string;
  token_endpoint: string;
  userinfo_endpoint?: string;
  jwks_uri?: string;
  registration_endpoint?: string;
  scopes_supported?: string[];
  response_types_supported?: string[];
  grant_types_supported?: string[];
  subject_types_supported?: string[];
  id_token_signing_alg_values_supported?: string[];
  id_token_encryption_alg_values_supported?: string[];
  id_token_encryption_enc_values_supported?: string[];
  userinfo_signing_alg_values_supported?: string[];
  userinfo_encryption_alg_values_supported?: string[];
  userinfo_encryption_enc_values_supported?: string[];
  request_object_signing_alg_values_supported?: string[];
  request_object_encryption_alg_values_supported?: string[];
  request_object_encryption_enc_values_supported?: string[];
  token_endpoint_auth_methods_supported?: string[];
  token_endpoint_auth_signing_alg_values_supported?: string[];
  display_values_supported?: string[];
  claim_types_supported?: string[];
  claims_supported?: string[];
  claims_parameter_supported?: boolean;
  request_parameter_supported?: boolean;
  request_uri_parameter_supported?: boolean;
  require_request_uri_registration?: boolean;
  op_policy_uri?: string;
  op_tos_uri?: string;
  service_documentation?: string;
  ui_locales_supported?: string[];
  claims_locales_supported?: string[];
  code_challenge_methods_supported?: string[];
  tls_client_certificate_bound_access_tokens?: boolean;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientMetadata = {
  client_id: string;
  client_secret?: string;
  redirect_uris?: string[];
  response_types?: string[];
  grant_types?: string[];
  token_endpoint_auth_method?: string;
  scope?: string;
  client_name?: string;
  client_uri?: string;
  logo_uri?: string;
  contacts?: string[];
  policy_uri?: string;
  tos_uri?: string;
  jwks_uri?: string;
  jwks?: Record<string, any>;
  sector_identifier_uri?: string;
  subject_type?: string;
  id_token_signed_response_alg?: string;
  id_token_encrypted_response_alg?: string;
  id_token_encrypted_response_enc?: string;
  userinfo_signed_response_alg?: string;
  userinfo_encrypted_response_alg?: string;
  userinfo_encrypted_response_enc?: string;
  request_object_signing_alg?: string;
  request_object_encryption_alg?: string;
  request_object_encryption_enc?: string;
  token_endpoint_auth_signing_alg?: string;
  default_max_age?: number;
  require_auth_time?: boolean;
  initiate_login_uri?: string;
  post_logout_redirect_uris?: string[];
  frontchannel_logout_uri?: string;
  frontchannel_logout_session_required?: boolean;
  backchannel_logout_uri?: string;
  backchannel_logout_session_required?: boolean;
  software_id?: string;
  software_version?: string;
  software_statement?: string;
  client_secret_expires_at?: number;
  client_id_issued_at?: number;
  client_secret_jwt?: string;
  client_authentication_methods?: string[];
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientRegistrationRequest = {
  client_name: string;
  redirect_uris?: string[];
  response_types?: string[];
  grant_types?: string[];
  token_endpoint_auth_method?: string;
  scope?: string;
  client_uri?: string;
  logo_uri?: string;
  contacts?: string[];
  policy_uri?: string;
  tos_uri?: string;
  jwks_uri?: string;
  jwks?: Record<string, any>;
  sector_identifier_uri?: string;
  subject_type?: string;
  id_token_signed_response_alg?: string;
  id_token_encrypted_response_alg?: string;
  id_token_encrypted_response_enc?: string;
  userinfo_signed_response_alg?: string;
  userinfo_encrypted_response_alg?: string;
  userinfo_encrypted_response_enc?: string;
  request_object_signing_alg?: string;
  request_object_encryption_alg?: string;
  request_object_encryption_enc?: string;
  token_endpoint_auth_signing_alg?: string;
  default_max_age?: number;
  require_auth_time?: boolean;
  initiate_login_uri?: string;
  post_logout_redirect_uris?: string[];
  frontchannel_logout_uri?: string;
  frontchannel_logout_session_required?: boolean;
  backchannel_logout_uri?: string;
  backchannel_logout_session_required?: boolean;
  software_id?: string;
  software_version?: string;
  software_statement?: string;
  client_secret_expires_at?: number;
  client_id_issued_at?: number;
  client_secret_jwt?: string;
  client_authentication_methods?: string[];
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientRegistrationResponse = {
  client_id: string;
  client_secret?: string;
  redirect_uris?: string[];
  response_types?: string[];
  grant_types?: string[];
  token_endpoint_auth_method?: string;
  scope?: string;
  client_name?: string;
  client_uri?: string;
  logo_uri?: string;
  contacts?: string[];
  policy_uri?: string;
  tos_uri?: string;
  jwks_uri?: string;
  jwks?: Record<string, any>;
  sector_identifier_uri?: string;
  subject_type?: string;
  id_token_signed_response_alg?: string;
  id_token_encrypted_response_alg?: string;
  id_token_encrypted_response_enc?: string;
  userinfo_signed_response_alg?: string;
  userinfo_encrypted_response_alg?: string;
  userinfo_encrypted_response_enc?: string;
  request_object_signing_alg?: string;
  request_object_encryption_alg?: string;
  request_object_encryption_enc?: string;
  token_endpoint_auth_signing_alg?: string;
  default_max_age?: number;
  require_auth_time?: boolean;
  initiate_login_uri?: string;
  post_logout_redirect_uris?: string[];
  frontchannel_logout_uri?: string;
  frontchannel_logout_session_required?: boolean;
  backchannel_logout_uri?: string;
  backchannel_logout_session_required?: boolean;
  software_id?: string;
  software_version?: string;
  software_statement?: string;
  client_secret_expires_at?: number;
  client_id_issued_at?: number;
  client_secret_jwt?: string;
  client_authentication_methods?: string[];
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientUpdateRequest = {
  client_id: string;
  client_secret?: string;
  redirect_uris?: string[];
  response_types?: string[];
  grant_types?: string[];
  token_endpoint_auth_method?: string;
  scope?: string;
  client_name?: string;
  client_uri?: string;
  logo_uri?: string;
  contacts?: string[];
  policy_uri?: string;
  tos_uri?: string;
  jwks_uri?: string;
  jwks?: Record<string, any>;
  sector_identifier_uri?: string;
  subject_type?: string;
  id_token_signed_response_alg?: string;
  id_token_encrypted_response_alg?: string;
  id_token_encrypted_response_enc?: string;
  userinfo_signed_response_alg?: string;
  userinfo_encrypted_response_alg?: string;
  userinfo_encrypted_response_enc?: string;
  request_object_signing_alg?: string;
  request_object_encryption_alg?: string;
  request_object_encryption_enc?: string;
  token_endpoint_auth_signing_alg?: string;
  default_max_age?: number;
  require_auth_time?: boolean;
  initiate_login_uri?: string;
  post_logout_redirect_uris?: string[];
  frontchannel_logout_uri?: string;
  frontchannel_logout_session_required?: boolean;
  backchannel_logout_uri?: string;
  backchannel_logout_session_required?: boolean;
  software_id?: string;
  software_version?: string;
  software_statement?: string;
  client_secret_expires_at?: number;
  client_id_issued_at?: number;
  client_secret_jwt?: string;
  client_authentication_methods?: string[];
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientUpdateResponse = {
  client_id: string;
  client_secret?: string;
  redirect_uris?: string[];
  response_types?: string[];
  grant_types?: string[];
  token_endpoint_auth_method?: string;
  scope?: string;
  client_name?: string;
  client_uri?: string;
  logo_uri?: string;
  contacts?: string[];
  policy_uri?: string;
  tos_uri?: string;
  jwks_uri?: string;
  jwks?: Record<string, any>;
  sector_identifier_uri?: string;
  subject_type?: string;
  id_token_signed_response_alg?: string;
  id_token_encrypted_response_alg?: string;
  id_token_encrypted_response_enc?: string;
  userinfo_signed_response_alg?: string;
  userinfo_encrypted_response_alg?: string;
  userinfo_encrypted_response_enc?: string;
  request_object_signing_alg?: string;
  request_object_encryption_alg?: string;
  request_object_encryption_enc?: string;
  token_endpoint_auth_signing_alg?: string;
  default_max_age?: number;
  require_auth_time?: boolean;
  initiate_login_uri?: string;
  post_logout_redirect_uris?: string[];
  frontchannel_logout_uri?: string;
  frontchannel_logout_session_required?: boolean;
  backchannel_logout_uri?: string;
  backchannel_logout_session_required?: boolean;
  software_id?: string;
  software_version?: string;
  software_statement?: string;
  client_secret_expires_at?: number;
  client_id_issued_at?: number;
  client_secret_jwt?: string;
  client_authentication_methods?: string[];
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientDeletionRequest = {
  client_id: string;
  client_secret?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientDeletionResponse = {
  success: boolean;
  error?: string;
  error_description?: string;
  error_uri?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientListResponse = {
  clients: Oauth2ClientMetadata[];
  total: number;
  limit: number;
  offset: number;
  next?: string;
  previous?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSearchRequest = {
  query: string;
  limit?: number;
  offset?: number;
  sort?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientSearchResponse = {
  clients: Oauth2ClientMetadata[];
  total: number;
  limit: number;
  offset: number;
  next?: string;
  previous?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientDetailsResponse = {
  client: Oauth2ClientMetadata;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretRotationRequest = {
  client_id: string;
  client_secret?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientSecretRotationResponse = {
  client_id: string;
  client_secret: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretResetRequest = {
  client_id: string;
  client_secret?: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientSecretResetResponse = {
  client_id: string;
  client_secret: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretUpdateRequest = {
  client_id: string;
  client_secret?: string;
  new_client_secret: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientSecretUpdateResponse = {
  client_id: string;
  client_secret: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretVerificationRequest = {
  client_id: string;
  client_secret: string;
  additional_parameters?: Record<string, any>;
};

export type Oauth2ClientSecretVerificationResponse = {
  client_id: string;
  client_secret_verified: boolean;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretVerificationError = {
  error: string;
  error_description?: string;
  error_uri?: string;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretVerificationSuccess = {
  client_id: string;
  client_secret_verified: boolean;
  additional_metadata?: Record<string, any>;
};

export type Oauth2ClientSecretVerificationResult =
  | Oauth2ClientSecretVerificationSuccess
  | Oauth2ClientSecretVerificationError;
