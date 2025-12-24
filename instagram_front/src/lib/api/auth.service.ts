import { apiClient } from "./client";
import { tokenStorage } from "../tokenStorage";
import type { LoginRequest, RegisterRequest, AuthResponse, User } from "@/types/auth.types";

class AuthService {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiClient.post<{ data: AuthResponse }>("/auth/login", {
      email,
      password,
    } as LoginRequest);

    console.log("🔍 Full response:", response);
    console.log("🔍 Response data:", response.data);
    console.log("🔍 Actual data:", response.data.data);
    console.log("🔍 Access token:", response.data.data.access);

    if (response.data.data.access) {
      tokenStorage.setTokens(response.data.data.access);
    }

    return response.data.data;
  }

  async register(
    id: string,
    email: string,
    password: string,
    nickname: string
  ): Promise<AuthResponse> {
    const response = await apiClient.post<{ data: AuthResponse }>("/auth/register", {
      id,
      email,
      password,
      nickname,
    } as RegisterRequest);

    if (response.data.data.access) {
      tokenStorage.setTokens(response.data.data.access);
    }

    return response.data.data;
  }

  async getProfile(): Promise<User> {
    const response = await apiClient.get<{ data: User }>("/auth/profile");
    return response.data.data;
  }

  async logout(): Promise<void> {
    try {
      // 서버에 로그아웃 요청 (refresh 토큰 무효화)
      const refreshToken = tokenStorage.getRefreshToken();
      if (refreshToken) {
        await apiClient.post("/auth/logout", { refreshToken });
      }
    } catch (error) {
      console.error("Logout request failed:", error);
      // 에러가 발생해도 계속 진행 (로컬 토큰은 제거해야 함)
    } finally {
      // 무조건 로컬 토큰 제거
      tokenStorage.clearTokens();
    }
  }
}

export const authService = new AuthService();
