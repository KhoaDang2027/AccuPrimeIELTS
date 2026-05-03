import { ApiClient } from "@/lib/api/client";
import { ApiResponse, LoginRequest, LoginResponse, RegisterRequest, UserResponse } from "@/lib/api/types";

export class AuthService {
  constructor(private readonly client: ApiClient) {}

  login(payload: LoginRequest) {
    return this.client.post<ApiResponse<LoginResponse>, LoginRequest>("/api/auth/login", payload);
  }

  register(payload: RegisterRequest) {
    return this.client.post<ApiResponse<UserResponse>, RegisterRequest>("/api/auth/register", payload);
  }
}
