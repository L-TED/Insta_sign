"use client";

import RegisterForm from "@/components/auth/RegisterForm";
import PublicRoute from "@/components/PublicRoute";

export default function RegisterPage() {
  return (
    <PublicRoute>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <RegisterForm />
      </div>
    </PublicRoute>
  );
}
