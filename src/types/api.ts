export interface LoginRequest {
  preferred_username: string;
  password: string;
  return_to?: string;
}

export interface SessionInfo {
  session_id: string;
  expires_at: number;
}

export interface ConsentContext {
  clientId: string;
  redirectUri: string;
  scopes: string[];
  preferred_username: string;
  name: string | null;
  state?: string;
  nonce?: string;
  scope?: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
}

export interface ConsentRequest {
  client_id: string;
  redirect_uri: string;
  scope?: string;
  state?: string;
  nonce?: string;
  code_challenge?: string;
  code_challenge_method?: string;
  action: 'approve' | 'deny';
}

export interface ConsentResponse {
  redirect_url: string;
}

export interface ErrorResponse {
  error: string;
  error_description: string;
  login_url?: string;
}

export interface ResetCodeRequest {
  preferred_username: string;
  email: string;
}

export interface ResetPasswordRequest {
  preferred_username: string;
  new_password: string;
  code: string;
}

export interface AuthorizedClient {
  client_id: string;
  scopes: string[];
  authorized_at: number;
  home_url?: string | null;
}

export interface CurrentUser {
  sub: string;
  preferred_username: string;
  name?: string;
  email?: string;
  email_verified?: boolean;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}
