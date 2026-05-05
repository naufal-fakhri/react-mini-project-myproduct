import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { productApi } from "../api";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

interface ProductState {
  items: Product[];
  total: number;
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

const initialState: ProductState = {
  items: [],
  total: 0,
  currentProduct: null,
  loading: false,
  error: null,
  searchQuery: "",
};

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (
    { limit, skip }: { limit: number; skip: number },
    { rejectWithValue },
  ) => {
    try {
      return await productApi.getAll(limit, skip);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to fetch products");
    }
  },
);

export const searchProducts = createAsyncThunk(
  "products/search",
  async (
    { query, limit, skip }: { query: string; limit: number; skip: number },
    { rejectWithValue },
  ) => {
    try {
      return await productApi.search(query, limit, skip);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to search products");
    }
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id: number, { rejectWithValue }) => {
    try {
      return await productApi.getById(id);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to fetch product");
    }
  },
);

export const createProduct = createAsyncThunk(
  "products/create",
  async (
    data: {
      title: string;
      description: string;
      price: number;
      category?: string;
      brand?: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await productApi.create(data);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to create product");
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (
    { id, data }: { id: number; data: Partial<Product> },
    { rejectWithValue },
  ) => {
    try {
      return await productApi.update(id, data);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to update product");
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: number, { rejectWithValue }) => {
    try {
      return await productApi.delete(id);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Failed to delete product");
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    clearCurrentProduct(state) {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<ProductsResponse>) => {
          state.loading = false;
          state.items = action.payload.products;
          state.total = action.payload.total;
        },
      )
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      })
      .addCase(searchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        searchProducts.fulfilled,
        (state, action: PayloadAction<ProductsResponse>) => {
          state.loading = false;
          state.items = action.payload.products;
          state.total = action.payload.total;
        },
      )
      .addCase(searchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProductById.fulfilled,
        (state, action: PayloadAction<Product>) => {
          state.loading = false;
          state.currentProduct = action.payload;
        },
      )
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      })
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteProduct.fulfilled,
        (state, action: PayloadAction<Product>) => {
          state.loading = false;
          state.items = state.items.filter((p) => p.id !== action.payload.id);
        },
      )
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Error";
      });
  },
});

export const { setSearchQuery, clearCurrentProduct } = productSlice.actions;
export default productSlice.reducer;
