"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { tokenStorage } from "@/lib/tokenStorage";
import { env } from "@/lib/env";

export default function DevTools() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // 프로덕션 환경에서는 표시하지 않음
  if (env.isProduction) {
    return null;
  }

  const handleClearTokens = () => {
    if (confirm("토큰을 삭제하시겠습니까?")) {
      tokenStorage.clearTokens();
      localStorage.removeItem("user");
      window.location.reload();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-colors font-mono text-sm"
        >
          🛠️ Dev
        </button>
      ) : (
        <div className="bg-gray-900 text-white p-4 rounded-lg shadow-2xl w-80 max-h-96 overflow-auto">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg">🛠️ Dev Tools</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Environment */}
          <div className="mb-4 p-2 bg-gray-800 rounded text-xs">
            <div className="font-semibold text-yellow-400 mb-1">Environment</div>
            <div>NODE_ENV: {env.nodeEnv}</div>
            <div>API URL: {env.apiUrl}</div>
          </div>

          {/* User Info */}
          <div className="mb-4 p-2 bg-gray-800 rounded text-xs">
            <div className="font-semibold text-blue-400 mb-1">Current User</div>
            {user ? (
              <pre className="whitespace-pre-wrap break-all">{JSON.stringify(user, null, 2)}</pre>
            ) : (
              <div className="text-gray-400">Not logged in</div>
            )}
          </div>

          {/* Tokens */}
          <div className="mb-4 p-2 bg-gray-800 rounded text-xs">
            <div className="font-semibold text-green-400 mb-1">Tokens</div>
            <div className="mb-1">
              <span className="text-gray-400">Access:</span>{" "}
              {tokenStorage.getAccessToken() ? (
                <span className="text-green-500">✓ Present</span>
              ) : (
                <span className="text-red-500">✗ None</span>
              )}
            </div>
            <div>
              <span className="text-gray-400">Refresh:</span>{" "}
              {tokenStorage.getRefreshToken() ? (
                <span className="text-green-500">✓ Present</span>
              ) : (
                <span className="text-red-500">✗ None</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button
              onClick={handleClearTokens}
              className="w-full px-3 py-2 bg-red-600 hover:bg-red-700 rounded text-sm font-medium transition-colors"
            >
              🗑️ Clear All Tokens
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
