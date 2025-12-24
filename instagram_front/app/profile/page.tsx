"use client";

import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto py-8 px-4">
          <div className="bg-white border border-gray-300 rounded-lg p-8 shadow-sm">
            <div className="flex items-center mb-8 pb-8 border-b">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center mr-8">
                <span className="text-5xl font-bold text-white">
                  {user?.nickname?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "?"}
                </span>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-semibold mb-2">{user?.nickname}</h1>
                <p className="text-gray-600 mb-4">{user?.email}</p>
                <button
                  onClick={handleLogout}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                >
                  로그아웃
                </button>
              </div>
            </div>

            <div className="pt-4">
              <h2 className="text-xl font-semibold mb-4">프로필 정보</h2>
              <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                <div className="flex">
                  <span className="font-medium text-gray-700 w-24">ID:</span>
                  <span className="text-gray-900">{user?.id}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-24">닉네임:</span>
                  <span className="text-gray-900">{user?.nickname}</span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 w-24">이메일:</span>
                  <span className="text-gray-900">{user?.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
