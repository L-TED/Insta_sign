import { apiClient } from "./client";
import type { LoginDto, RegisterDto, AuthResponse, TokenValidationResponse } from "@/types";

export const authService = {
  async login(data: LoginDto): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", data);

    if (response.data.access) {
      localStorage.setItem("accessToken", response.data.access);
    }

    return response.data;
  },

  async register(data: RegisterDto): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/users", data);
    return response.data;
  },

  async logout(userId: string): Promise<void> {
    await apiClient.post("/auth/logout", { userId });
    localStorage.removeItem("accessToken");
  },

  async validateToken(token: string): Promise<TokenValidationResponse> {
    const response = await apiClient.post<TokenValidationResponse>("/auth/validToken", {
      token,
    });
    return response.data;
  },

  async refreshToken(): Promise<string> {
    const response = await apiClient.post<AuthResponse>("/auth/refresh");
    const { access } = response.data;

    if (access) {
      localStorage.setItem("accessToken", access);
    }

    return access;
  },
};
