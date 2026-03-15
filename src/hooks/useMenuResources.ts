/**
 * useMenuResources Hook
 * 轉換 Menu Items 為 Refine Resources
 */

import { useMemo } from 'react';
import { MenuItem } from '../types/menu';
import { IResourceItem } from '@refinedev/core';

export const useMenuResources = (menuItems: MenuItem[]): IResourceItem[] => {
    return useMemo(() => {
        return menuItems.map((item) => ({
            name: item.name,
            list: `${item.path}`,
            create: `${item.path}/create`,
            edit: `${item.path}/edit/:id`,
            show: `${item.path}/show/:id`,
            icon: item.icon,
            label: item.label || item.name,
            meta: {
                canDelete: item.canDelete !== false,
                ...item.meta,
            },
        }));
    }, [menuItems]);
};

