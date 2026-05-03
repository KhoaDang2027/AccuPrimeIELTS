export type UUID = string;

export interface ApiResponse<T> {
  code: number;
  message: string;
  result: T;
}

export interface PageResponse<T> {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalElements: number;
  data: T[];
}

export interface UserResponse {
  id: UUID;
  username: string;
  role: string;
}

export interface UpdateUserRequest {
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken?: string;
  token?: string;
  refreshToken?: string;
  userId?: UUID;
  id?: UUID;
  username?: string;
  role?: string;
}

export interface Question {
  id: number;
  content: string;
  metadata: Record<string, unknown>;
}

export interface QuestionGroup {
  id: number;
  type: string;
  instruction: string;
  questions: Question[];
}

export interface Passage {
  id: number;
  title: string;
  content: string;
  questionGroups: QuestionGroup[];
}

export interface Test {
  id: number;
  title: string;
  passages: Passage[];
}

export interface QuestionRequest {
  content: string;
  questionGroupId: number;
  metadata: Record<string, unknown>;
}

export interface QuestionGroupRequest {
  type: string;
  instruction: string;
  passageId: number;
}

export interface PassageRequest {
  title: string;
  content: string;
  testId: number;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export interface OrderDetailRequest {
  id: number;
  quantity: number;
}

export interface OrderRequest {
  customerName: string;
  orderDetails: OrderDetailRequest[];
  productIds: number[];
}

export interface OrderDetail {
  id: number;
  quatity: number;
  product: Product;
  name: string;
  price: number;
}

export interface Order {
  id: number;
  customerName: string;
  orderTime: string;
  orderDetails: OrderDetail[];
  totalPrice: number;
}

export interface AnswerRequest {
  questionId: number;
  answerData: Record<string, unknown>;
}

export interface SubmitTestRequest {
  userId: UUID;
  testId: number;
  answers: AnswerRequest[];
}

export interface UserAnswer {
  id: number;
  question: Question;
  answerData: Record<string, unknown>;
  isCorrect: boolean;
}

export interface TestAttempt {
  id: number;
  userId: UUID;
  test: Test;
  startTime: string;
  endTime: string;
  rawScore: number;
  bandScore: number;
  status: string;
  userAnswers: UserAnswer[];
}
