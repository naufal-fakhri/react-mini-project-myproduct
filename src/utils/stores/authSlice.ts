import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { authApi } from "../api";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

interface AuthLoginResponse extends AuthUser {
  accessToken: string;
  refreshToken: string;
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
}

const TOKEN_KEY = "auth_tokens";

const saveTokens = (accessToken: string, refreshToken: string) => {
  sessionStorage.setItem(
    TOKEN_KEY,
    JSON.stringify({ accessToken, refreshToken }),
  );
};

const clearTokens = () => {
  sessionStorage.removeItem(TOKEN_KEY);
};

export const getAccessToken = (): string | null => {
  const raw = sessionStorage.getItem(TOKEN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw).accessToken ?? null;
  } catch {
    return null;
  }
};

export const getRefreshToken = (): string | null => {
  const raw = sessionStorage.getItem(TOKEN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw).refreshToken ?? null;
  } catch {
    return null;
  }
};

const extractUser = (data: AuthLoginResponse): AuthUser => {
  const { accessToken: _a, refreshToken: _r, ...user } = data;
  return user;
};

const storedUser = localStorage.getItem("auth_user");
const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (
    payload: { username: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const data: AuthLoginResponse = await authApi.login(payload);
      saveTokens(data.accessToken, data.refreshToken);
      return extractUser(data);
    } catch (err: unknown) {
      if (err instanceof Error) return rejectWithValue(err.message);
      return rejectWithValue("Login failed");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.error = null;
      localStorage.removeItem("auth_user");
      clearTokens();
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<AuthUser>) => {
          state.loading = false;
          state.user = action.payload;
          localStorage.setItem("auth_user", JSON.stringify(action.payload));
        },
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Login failed";
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
