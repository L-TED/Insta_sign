export interface User {
  id: string;
  email: string;
  nickname: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  id: string;
  email: string;
  password: string;
  nickname: string;
}

export interface AuthResponse {
  access: string;
  users?: User;
}
