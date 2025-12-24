"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/api/auth.service";
import { tokenStorage } from "@/lib/tokenStorage";
import type { User } from "@/types/auth.types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (id: string, email: string, password: string, nickname: string) => Promise<void>;
  logout: () => void;
}

const USER_STORAGE_KEY = "user";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const initAuth = async () => {
      const hasToken = tokenStorage.hasTokens();

      if (!hasToken) {
        setLoading(false);
        return;
      }

      // 먼저 localStorage의 user 정보로 즉시 표시
      const cachedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (cachedUser) {
        try {
          setUser(JSON.parse(cachedUser));
        } catch (error) {
          console.error("Failed to parse cached user:", error);
        }
      }

      // 그 다음 최신 정보 가져와서 업데이트
      try {
        const userData = await authService.getProfile();
        setUser(userData);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      } catch (error) {
        console.error("Failed to get profile:", error);
        tokenStorage.clearTokens();
        localStorage.removeItem(USER_STORAGE_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login(email, password);

    // accessToken은 auth.service.ts에서 이미 저장됨
    console.log("� Response in AuthContext:", response);
    console.log("�🔑 Token saved:", response.access);

    // 로그인 후 프로필 정보 가져오기
    try {
      const userData = await authService.getProfile();
      setUser(userData);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      console.log("✅ Login completed, user set:", userData);
    } catch (error) {
      console.error("Failed to get profile after login:", error);
      throw error;
    }
  };

  const register = async (id: string, email: string, password: string, nickname: string) => {
    const response = await authService.register(id, email, password, nickname);

    // accessToken은 auth.service.ts에서 이미 저장됨
    console.log("🔑 Token saved:", response.access);

    // 회원가입 후 프로필 정보 가져오기
    try {
      const userData = await authService.getProfile();
      setUser(userData);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      console.log("✅ Register completed, user set:", userData);
    } catch (error) {
      console.error("Failed to get profile after register:", error);
      throw error;
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
