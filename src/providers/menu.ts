import { API_URL, TOKEN_KEY } from "./constants";
import { MenuApiItem, MenuItem, MenuResponse } from "../types/menu";

const withLeadingSlash = (path: string): string => {
    if (!path) return "/";
    return path.startsWith("/") ? path : `/${path}`;
};

const normalizeMenuItem = (item: MenuApiItem, index: number): MenuItem | null => {
    const rawPath = item.path ?? "";
    const path = withLeadingSlash(rawPath.trim());

    const fallbackName = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
    const name = (item.name ?? fallbackName).trim();

    if (!name) {
        return null;
    }

    const id = String(item.id ?? name);
    const meta = item.meta ?? {};

    return {
        id,
        name,
        path,
        icon: item.icon,
        label: item.label ?? name,
        order: item.order ?? index,
        canDelete: item.canDelete,
        meta: {
            ...meta,
            description: item.description ?? meta.description,
        },
        children: item.children
            ?.map((child, childIndex) => normalizeMenuItem(child, childIndex))
            .filter((child): child is MenuItem => child !== null),
    };
};

const readMenuArray = (payload: unknown): MenuApiItem[] => {
    if (Array.isArray(payload)) {
        return payload as MenuApiItem[];
    }

    if (payload && typeof payload === "object") {
        const response = payload as MenuResponse;
        if (Array.isArray(response.data)) {
            return response.data;
        }
    }

    return [];
};

export const getMenuItems = async (): Promise<MenuItem[]> => {
    const token = localStorage.getItem(TOKEN_KEY);
    const response = await fetch(`${API_URL}/menu`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
        },
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch menu: ${response.status} ${response.statusText}`);
    }

    const payload = await response.json();
    const items = readMenuArray(payload);

    return items
        .map((item, index) => normalizeMenuItem(item, index))
        .filter((item): item is MenuItem => item !== null)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

