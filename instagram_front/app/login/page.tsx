"use client";

import LoginForm from "@/components/auth/LoginForm";
import PublicRoute from "@/components/PublicRoute";

export default function LoginPage() {
  return (
    <PublicRoute>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoginForm />
      </div>
    </PublicRoute>
  );
}
