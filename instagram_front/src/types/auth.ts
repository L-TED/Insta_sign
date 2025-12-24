export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  name?: string;
}

export interface AuthResponse {
  access: string;
  user?: User;
}

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface TokenValidationResponse {
  valid: boolean;
  user?: User;
}
