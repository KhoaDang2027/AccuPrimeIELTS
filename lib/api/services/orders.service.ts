import { ApiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import { Order, OrderRequest } from "@/lib/api/types";
import { unwrapApiResult } from "@/lib/api/unwrap";

export class OrdersService {
  constructor(private readonly client: ApiClient) {}

  async getAll(): Promise<Order[]> {
    const raw = await this.client.get<Order[] | ApiResponse<Order[]>>("/api/orders");
    return unwrapApiResult<Order[]>(raw);
  }

  async add(payload: OrderRequest): Promise<Order> {
    const raw = await this.client.post<Order | ApiResponse<Order>, OrderRequest>(
      "/api/orders",
      payload,
    );
    return unwrapApiResult<Order>(raw);
  }
}
