export interface LoginResponse {
  userName: string;
  email: string;
  token: string;
  tokenExpiration: Date;
  refreshToken: string;
  refreshTokenExpiration: string;
}
