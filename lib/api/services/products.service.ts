import { ApiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import { Product } from "@/lib/api/types";
import { unwrapApiResult } from "@/lib/api/unwrap";

export type CreateProductPayload = Pick<Product, "name" | "price" | "stock">;

export class ProductsService {
  constructor(private readonly client: ApiClient) {}

  async getAll(): Promise<Product[]> {
    const raw = await this.client.get<Product[] | ApiResponse<Product[]>>("/api/products");
    return unwrapApiResult<Product[]>(raw);
  }

  async getById(id: number): Promise<Product> {
    const raw = await this.client.get<Product | ApiResponse<Product>>(`/api/products/${id}`);
    return unwrapApiResult<Product>(raw);
  }

  async add(payload: CreateProductPayload): Promise<Product> {
    const raw = await this.client.post<Product | ApiResponse<Product>, CreateProductPayload>(
      "/api/products",
      payload,
    );
    return unwrapApiResult<Product>(raw);
  }
}
