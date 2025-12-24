import { apiClient } from "./client";

interface UpdateProfileDto {
  nickname?: string;
  email?: string;
}

class UserService {
  async updateProfile(id: string, data: UpdateProfileDto): Promise<void> {
    await apiClient.patch(`/users/${id}`, data);
  }

  async deleteAccount(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`);
  }
}

export const userService = new UserService();
