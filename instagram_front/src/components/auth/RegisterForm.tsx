"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { handleApiError } from "@/lib/api/errorHandler";
import Toast from "@/components/ui/Toast";

export default function RegisterForm() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const { register } = useAuth();
  const router = useRouter();

  const isFormValid =
    id.trim() !== "" && email.trim() !== "" && password.trim() !== "" && nickname.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await register(id, email, password, nickname);
      setToast({ message: "회원가입 성공!", type: "success" });
      setTimeout(() => router.push("/profile"), 1000);
    } catch (err) {
      setToast({ message: handleApiError(err), type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-300 px-10 py-8 mb-3 rounded-sm">
          {/* Instagram Logo */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold" style={{ fontFamily: "cursive" }}>
              Instagram
            </h1>
            <p className="text-gray-500 text-sm mt-3">
              친구들의 사진과 동영상을 보려면 가입하세요.
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-2">
            {/* ID Input */}
            <input
              type="text"
              placeholder="아이디"
              value={id}
              onChange={(e) => setId(e.target.value)}
              disabled={isLoading}
              required
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            {/* Email Input */}
            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            {/* Nickname Input */}
            <input
              type="text"
              placeholder="닉네임"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              disabled={isLoading}
              required
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            {/* Password Input */}
            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              required
              className="w-full px-2 py-2 text-sm border border-gray-300 rounded bg-gray-50 focus:outline-none focus:border-gray-400 disabled:opacity-50"
            />

            {/* Register Button */}
            <button
              type="submit"
              disabled={!isFormValid || isLoading}
              className={`w-full py-2 rounded font-semibold text-sm mt-4 transition-colors ${
                isFormValid && !isLoading
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : "bg-blue-300 text-white cursor-not-allowed"
              }`}
            >
              {isLoading ? "가입 중..." : "가입"}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <div className="bg-white border border-gray-300 px-10 py-5 text-center rounded-sm">
          <p className="text-sm">
            이미 계정이 있으신가요?{" "}
            <a href="/login" className="text-blue-500 font-semibold hover:underline">
              로그인
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
