import { ApiClient } from "@/lib/api/client";
import { ApiResponse, PageResponse, UpdateUserRequest, UserResponse } from "@/lib/api/types";

export class UsersService {
  constructor(private readonly client: ApiClient) {}

  getAll(params?: { page?: number; size?: number }) {
    return this.client.get<ApiResponse<PageResponse<UserResponse>>>("/api/users", { query: params });
  }

  getById(id: string) {
    return this.client.get<ApiResponse<UserResponse>>(`/api/users/${id}`);
  }

  update(id: string, payload: UpdateUserRequest) {
    return this.client.put<ApiResponse<UserResponse>, UpdateUserRequest>(`/api/users/${id}`, payload);
  }

  remove(id: string) {
    return this.client.delete<ApiResponse<string>>(`/api/users/${id}`);
  }
}
