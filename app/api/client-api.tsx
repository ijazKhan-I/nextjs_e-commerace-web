import { Product } from "../types/types";


const BASE_URL ="https://api.escuelajs.co/api/v1/";

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

interface ApiOptions<T = unknown> {
  method?: HttpMethod;
  body?: T;
  token?: string;
}

export async function clientApi<ResponseType = unknown, BodyType = unknown>(
  endpoint: string,
  options: ApiOptions<BodyType> = {}
): Promise<ResponseType> {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options.token && {
          Authorization: `Bearer ${options.token}`,
        }),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.message || "Something went wrong");
    }

    return data as ResponseType;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("API Error:", error.message);
      throw error;
    }
    throw new Error("Unknown error occurred");
  }
}







export async function getProducts() {
  return clientApi<Product[]>("products");
}

export async function getProductById(id: number) {
  return clientApi<Product>(`products/${id}`);
}