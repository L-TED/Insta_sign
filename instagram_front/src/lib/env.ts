const getEnvVar = (key: string, fallback?: string): string => {
  const value = process.env[key] || fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
};

export const env = {
  apiUrl: getEnvVar("NEXT_PUBLIC_API_URL", "http://localhost:3001"),
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
  nodeEnv: process.env.NODE_ENV || "development",
} as const;

// 환경변수 검증
if (typeof window === "undefined") {
  console.log("Environment loaded:", {
    apiUrl: env.apiUrl,
    nodeEnv: env.nodeEnv,
  });
}
