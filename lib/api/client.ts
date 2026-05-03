type Primitive = string | number | boolean;
type QueryValue = Primitive | Primitive[] | null | undefined;
type QueryParams = Record<string, QueryValue>;

const DEFAULT_BASE_URL = "https://ielts.phd.com.vn";

export class ApiError extends Error {
  status: number;
  payload?: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

export interface RequestOptions {
  query?: QueryParams;
  token?: string;
  headers?: HeadersInit;
  signal?: AbortSignal;
}

export interface ApiClientOptions {
  baseUrl?: string;
  getToken?: () => string | null | undefined;
}

export class ApiClient {
  private readonly baseUrl: string;
  private readonly getToken?: () => string | null | undefined;

  constructor(options: ApiClientOptions = {}) {
    const configuredBaseUrl = (
      options.baseUrl ??
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      DEFAULT_BASE_URL
    ).replace(/\/$/, "");

    // Trên browser luôn ưu tiên gọi qua same-origin proxy để tránh CORS.
    if (
      typeof window !== "undefined" &&
      /^https?:\/\/ielts\.phd\.com\.vn/i.test(configuredBaseUrl)
    ) {
      this.baseUrl = "/api/proxy";
    } else {
      this.baseUrl = configuredBaseUrl;
    }
    this.getToken = options.getToken;
  }

  async get<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  async post<T, TBody = unknown>(
    path: string,
    body?: TBody,
    options: RequestOptions = {},
  ): Promise<T> {
    return this.request<T>(path, { ...options, method: "POST", body });
  }

  async put<T, TBody = unknown>(
    path: string,
    body?: TBody,
    options: RequestOptions = {},
  ): Promise<T> {
    return this.request<T>(path, { ...options, method: "PUT", body });
  }

  async delete<T>(path: string, options: RequestOptions = {}): Promise<T> {
    return this.request<T>(path, { ...options, method: "DELETE" });
  }

  private buildUrl(path: string, query?: QueryParams): string {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const rawUrl = `${this.baseUrl}${normalizedPath}`;
    const url = new URL(
      /^https?:\/\//i.test(rawUrl)
        ? rawUrl
        : typeof window !== "undefined"
          ? new URL(rawUrl, window.location.origin).toString()
          : rawUrl,
    );

    if (!query) {
      return url.toString();
    }

    Object.entries(query).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }
      if (Array.isArray(value)) {
        value.forEach((item) => url.searchParams.append(key, String(item)));
        return;
      }
      url.searchParams.set(key, String(value));
    });

    return url.toString();
  }

  private async request<T>(
    path: string,
    config: RequestOptions & {
      method: "GET" | "POST" | "PUT" | "DELETE";
      body?: unknown;
    },
  ): Promise<T> {
    const token = config.token ?? this.getToken?.();
    const headers = new Headers(config.headers);
    headers.set("Accept", "application/json");

    let body: BodyInit | undefined;
    if (config.body !== undefined) {
      headers.set("Content-Type", "application/json");
      body = JSON.stringify(config.body);
    }

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(this.buildUrl(path, config.query), {
      method: config.method,
      headers,
      body,
      signal: config.signal,
    });

    const text = await response.text();
    let payload: unknown = undefined;
    if (text) {
      try {
        payload = JSON.parse(text) as unknown;
      } catch {
        payload = text;
      }
    }

    if (!response.ok) {
      throw new ApiError(
        `Request failed: ${response.status}`,
        response.status,
        payload,
      );
    }

    return payload as T;
  }
}
