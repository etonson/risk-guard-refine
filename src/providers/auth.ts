import type { AuthProvider } from "@refinedev/core";
import { API_URL } from "./constants";

export const authProvider: AuthProvider = {
    // 登入
    login: async ({ email, username, password }) => {
        try {
            console.log("[auth] login request", { email, username });
            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // 帶 cookie
                body: JSON.stringify({ email, username, password }),
            });

            const text = await response.text();
            if (!response.ok) {
                let errorMsg = "Invalid credentials";
                try {
                    const data = JSON.parse(text);
                    errorMsg = data.message || errorMsg;
                } catch { /* ignore JSON parse error, use default message */ }
                return {
                    success: false,
                    error: { name: "LoginError", message: errorMsg },
                };
            }

            // 成功後前端無需手動讀 Set-Cookie，瀏覽器會自動帶 cookie
            return { success: true, redirectTo: "/" };
        } catch {
            return { success: false, error: { name: "LoginError", message: "Something went wrong" } };
        }
    },

    // 登出
    logout: async () => {
        try {
            console.log("[auth] logout request");
            const response = await fetch(`${API_URL}/auth/logout`, {
                method: "POST",
                credentials: "include",
            });
            console.log("[auth] logout response status", response.status);
        } catch (error) {
            console.error("[auth] logout exception", error);
        }
        return { success: true, redirectTo: "/login" };
    },

    // 驗證是否登入
    check: async () => {
        const NOT_AUTH = { authenticated: false, redirectTo: "/login", logout: true } as const;

        /** 解析 /auth/me response，確認是真實已登入的 user（有 id 或 email）
         *  防止後端把 /auth/me 設為 public endpoint 時對匿名用戶也回 200 */
        const parseAuthenticatedUser = async (res: Response): Promise<boolean> => {
            if (!res.ok) return false;
            try {
                const text = await res.text();
                const user = JSON.parse(text);
                const valid = !!(user && (user.id != null || user.email));
                console.log("[auth] /auth/me body valid:", valid, user);
                return valid;
            } catch {
                console.warn("[auth] /auth/me body parse failed → treat as unauthenticated");
                return false;
            }
        };

        try {
            console.log("[auth] check /auth/me");
            const response = await fetch(`${API_URL}/auth/me`, {
                method: "GET",
                credentials: "include",
                cache: "no-store",
            });

            // 200 但需驗證 body 確實有真實 user，避免後端對匿名用戶也回 200
            if (response.ok) {
                const valid = await parseAuthenticatedUser(response);
                if (valid) {
                    console.log("[auth] /auth/me ok, authenticated");
                    return { authenticated: true };
                }
                console.warn("[auth] /auth/me returned 200 but no valid user → unauthenticated");
                return NOT_AUTH;
            }

            if (response.status === 401) {
                // 嘗試 refresh token
                console.log("[auth] /auth/me 401, trying refresh");
                const refreshResp = await fetch(`${API_URL}/auth/refresh`, {
                    method: "POST",
                    credentials: "include",
                    cache: "no-store",
                });

                console.log("[auth] /auth/refresh status", refreshResp.status);

                if (refreshResp.ok) {
                    console.log("[auth] refresh ok, retry /auth/me");
                    const retryMe = await fetch(`${API_URL}/auth/me`, {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store",
                    });
                    const valid = await parseAuthenticatedUser(retryMe);
                    return valid ? { authenticated: true } : NOT_AUTH;
                }

                return NOT_AUTH;
            }

            return NOT_AUTH;
        } catch (error) {
            console.error("[auth] check exception", error);
            return NOT_AUTH;
        }
    },

    // 取得使用者權限
    getPermissions: async () => {
        return null; // 可根據後端 roles/permissions 實作
    },

    // 取得使用者資訊
    getIdentity: async () => {
        try {
            console.log("[auth] getIdentity /auth/me");
            const response = await fetch(`${API_URL}/auth/me`, {
                method: "GET",
                credentials: "include",
            });

            if (!response.ok) {
                console.warn("[auth] getIdentity failed", response.status);
                return null;
            }

            const text = await response.text();
            console.log("[auth] getIdentity response text", text);

            try {
                const user = JSON.parse(text);
                return {
                    id: user.id,
                    name: user.name || user.email,
                    email: user.email,
                    avatar: user.avatar || "https://i.pravatar.cc/300",
                };
            } catch (error) {
                console.error("[auth] getIdentity JSON parse error", error);
                return null;
            }
        } catch (error) {
            console.error("[auth] getIdentity exception", error);
            return null;
        }
    },

    // 統一錯誤處理
    onError: async (error) => {
        console.error("[auth] onError", error);
        return { error };
    },
};
