import { ApiClient } from "@/lib/api/client";
import { ApiResponse, QuestionGroup, QuestionGroupRequest } from "@/lib/api/types";

export class QuestionGroupsService {
  constructor(private readonly client: ApiClient) {}

  getAll() {
    return this.client.get<ApiResponse<QuestionGroup[]>>("/api/question-groups");
  }

  getById(id: number) {
    return this.client.get<ApiResponse<QuestionGroup>>(`/api/question-groups/${id}`);
  }

  getByPassageId(passageId: number) {
    return this.client.get<ApiResponse<QuestionGroup[]>>(`/api/question-groups/passage/${passageId}`);
  }

  add(payload: QuestionGroupRequest) {
    return this.client.post<ApiResponse<QuestionGroup>, QuestionGroupRequest>("/api/question-groups", payload);
  }

  update(id: number, payload: QuestionGroupRequest) {
    return this.client.put<ApiResponse<QuestionGroup>, QuestionGroupRequest>(`/api/question-groups/${id}`, payload);
  }

  remove(id: number) {
    return this.client.delete<ApiResponse<unknown>>(`/api/question-groups/${id}`);
  }
}
