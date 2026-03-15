/**
 * Menu 類型定義
 * Menu Type Definitions
 */

export interface MenuItemMeta {
    icon?: string;
    label?: string;
    description?: string;
    order?: number;
    canDelete?: boolean;
    [key: string]: any;
}

export interface MenuApiItem {
    id?: string | number;
    name?: string;
    path?: string;
    icon?: string;
    label?: string;
    description?: string;
    order?: number;
    canDelete?: boolean;
    meta?: MenuItemMeta;
    children?: MenuApiItem[];
}

export interface MenuItem {
    id: string;
    name: string;
    path: string;
    icon?: string;
    label?: string;
    order?: number;
    canDelete?: boolean;
    meta?: MenuItemMeta;
    children?: MenuItem[];
}

export interface MenuResponse {
    success?: boolean;
    data?: MenuApiItem[];
    message?: string;
}

