import { ApiClient } from "@/lib/api/client";
import { ApiResponse, Passage, PassageRequest } from "@/lib/api/types";

export class PassagesService {
  constructor(private readonly client: ApiClient) {}

  getAll() {
    return this.client.get<ApiResponse<Passage[]>>("/api/passages");
  }

  getById(id: number) {
    return this.client.get<ApiResponse<Passage>>(`/api/passages/${id}`);
  }

  getByTestId(testId: number) {
    return this.client.get<ApiResponse<Passage[]>>(`/api/passages/test/${testId}`);
  }

  add(payload: PassageRequest) {
    return this.client.post<ApiResponse<Passage>, PassageRequest>("/api/passages", payload);
  }

  update(id: number, payload: PassageRequest) {
    return this.client.put<ApiResponse<Passage>, PassageRequest>(`/api/passages/${id}`, payload);
  }

  remove(id: number) {
    return this.client.delete<ApiResponse<unknown>>(`/api/passages/${id}`);
  }
}
