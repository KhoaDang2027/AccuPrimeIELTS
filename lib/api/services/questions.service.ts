import { ApiClient } from "@/lib/api/client";
import { ApiResponse, Question, QuestionRequest } from "@/lib/api/types";

export class QuestionsService {
  constructor(private readonly client: ApiClient) {}

  getAll() {
    return this.client.get<ApiResponse<Question[]>>("/api/questions");
  }

  getById(id: number) {
    return this.client.get<ApiResponse<Question>>(`/api/questions/${id}`);
  }

  getByGroupId(groupId: number) {
    return this.client.get<ApiResponse<Question[]>>(`/api/questions/group/${groupId}`);
  }

  add(payload: QuestionRequest) {
    return this.client.post<ApiResponse<Question>, QuestionRequest>("/api/questions", payload);
  }

  update(id: number, payload: QuestionRequest) {
    return this.client.put<ApiResponse<Question>, QuestionRequest>(`/api/questions/${id}`, payload);
  }

  remove(id: number) {
    return this.client.delete<ApiResponse<unknown>>(`/api/questions/${id}`);
  }
}
