import { AxiosError } from "axios";
import type { ApiError } from "@/types/error.types";

export const handleApiError = (error: unknown): string => {
  // Axios 에러인 경우
  if (error instanceof AxiosError) {
    // 네트워크 에러
    if (!error.response) {
      return "네트워크 연결을 확인해주세요";
    }

    const status = error.response.status;
    const apiError = error.response.data as ApiError;

    // 서버에서 제공한 메시지가 있으면 우선 사용
    if (apiError?.message) {
      return apiError.message;
    }

    // 상태 코드별 기본 메시지
    switch (status) {
      case 401:
        return "인증이 만료되었습니다";
      case 403:
        return "권한이 없습니다";
      case 404:
        return "요청한 정보를 찾을 수 없습니다";
      case 500:
        return "서버 오류가 발생했습니다";
      default:
        return "오류가 발생했습니다. 다시 시도해주세요";
    }
  }

  // 일반 에러
  if (error instanceof Error) {
    return error.message;
  }

  return "알 수 없는 오류가 발생했습니다";
};
