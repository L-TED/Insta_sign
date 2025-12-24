"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { handleApiError } from "@/lib/api/errorHandler";
import Toast from "@/components/ui/Toast";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const { login } = useAuth();
  const router = useRouter();

  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const handleLogin = async () => {
    if (isLoading) return;

    setIsLoading(true);
    setErrorMessage("");

    console.log("🚀 로그인 시작");

    try {
      console.log("📧 이메일:", email);

      // login 호출
      await login(email, password);

      console.log("✅ login 함수 완료");
      console.log("💾 토큰 확인:", localStorage.getItem("accessToken") ? "있음" : "없음");

      setErrorMessage("");
      setToast({ message: "로그인 성공!", type: "success" });

      console.log("⏰ 1초 후 이동 예약");

      // setTimeout 제거하고 바로 이동
      console.log("🔄 프로필로 즉시 이동 시작");
      router.push("/profile");

      // 혹시 안 되면 강제 이동
      setTimeout(() => {
        console.log("🔄 강제 이동 시도");
        window.location.href = "/profile";
      }, 1500);
    } catch (err) {
      console.error("❌ 로그인 에러:", err);
      const error = handleApiError(err);
      console.log("📝 에러 메시지:", error);

      setErrorMessage(error);
      setToast({ message: error, type: "error" });

      console.log("🛑 에러 처리 완료");
    } finally {
      console.log("🏁 finally 블록");
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && isFormValid && !isLoading) {
      e.preventDefault();
      e.stopPropagation();
      console.log("⌨️ Enter 키 감지");
      handleLogin();
    }
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-300 px-10 py-8 mb-3 rounded-sm">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold" style={{ fontFamily: "cursive" }}>
              Instagram
            </h1>
          </div>

          <div className="space-y-2">
            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            <button
              type="button"
              onClick={handleLogin}
              disabled={!isFormValid || isLoading}
              className={`w-full py-2 rounded font-semibold text-sm mt-4 transition-colors ${
                isFormValid && !isLoading
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : "bg-blue-300 text-white cursor-not-allowed"
              }`}
            >
              {isLoading ? "로그인 중..." : "로그인"}
            </button>

            {errorMessage && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-600 text-center">
                {errorMessage}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-300 px-10 py-5 text-center rounded-sm">
          <p className="text-sm">
            계정이 없으신가요?{" "}
            <a href="/register" className="text-blue-500 font-semibold hover:underline">
              가입하기
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
