import { ApiClient, ApiClientOptions } from "@/lib/api/client";
import { AttemptsService } from "@/lib/api/services/attempts.service";
import { AuthService } from "@/lib/api/services/auth.service";
import { getStoredToken } from "@/lib/auth/session";
import { OrdersService } from "@/lib/api/services/orders.service";
import { PassagesService } from "@/lib/api/services/passages.service";
import { ProductsService } from "@/lib/api/services/products.service";
import { QuestionGroupsService } from "@/lib/api/services/question-groups.service";
import { QuestionsService } from "@/lib/api/services/questions.service";
import { TestsService } from "@/lib/api/services/tests.service";
import { UsersService } from "@/lib/api/services/users.service";

export * from "@/lib/api/client";
export * from "@/lib/api/types";
export { unwrapApiResult } from "@/lib/api/unwrap";

export interface ApiServices {
  client: ApiClient;
  auth: AuthService;
  users: UsersService;
  tests: TestsService;
  passages: PassagesService;
  questionGroups: QuestionGroupsService;
  questions: QuestionsService;
  attempts: AttemptsService;
  products: ProductsService;
  orders: OrdersService;
}

export function createApiServices(options?: ApiClientOptions): ApiServices {
  const client = new ApiClient(options);

  return {
    client,
    auth: new AuthService(client),
    users: new UsersService(client),
    tests: new TestsService(client),
    passages: new PassagesService(client),
    questionGroups: new QuestionGroupsService(client),
    questions: new QuestionsService(client),
    attempts: new AttemptsService(client),
    products: new ProductsService(client),
    orders: new OrdersService(client),
  };
}

export function createBrowserApiServices(
  options?: Omit<ApiClientOptions, "getToken">,
): ApiServices {
  return createApiServices({
    ...options,
    baseUrl: options?.baseUrl,
    getToken: getStoredToken,
  });
}
