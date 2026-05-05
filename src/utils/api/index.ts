const BASE_URL = "https://dummyjson.com";

import { getAccessToken } from "../stores/authSlice";

interface LoginPayload {
  username: string;
  password: string;
}

interface ApiProduct {
  title: string;
  description: string;
  price: number;
  category?: string;
  brand?: string;
  thumbnail?: string;
}

const authHeaders = (): Record<string, string> => {
  const token = getAccessToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

export const authApi = {
  login: async (payload: LoginPayload) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Login failed");
    }
    return res.json();
  },
};

export const productApi = {
  getAll: async (limit = 10, skip = 0) => {
    const res = await fetch(
      `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
      {
        headers: authHeaders(),
      },
    );
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
  },

  search: async (query: string, limit = 10, skip = 0) => {
    const res = await fetch(
      `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
      { headers: authHeaders() },
    );
    if (!res.ok) throw new Error("Failed to search products");
    return res.json();
  },

  getById: async (id: number) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
  },

  create: async (data: ApiProduct) => {
    const res = await fetch(`${BASE_URL}/products/add`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create product");
    return res.json();
  },

  update: async (id: number, data: Partial<ApiProduct>) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update product");
    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Failed to delete product");
    return res.json();
  },
};
