/**
 * Menu Context
 * 動態 Menu 管理
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MenuItem } from '../../types/menu';
import { getMenuItems } from '../../providers/menu';

interface MenuContextType {
    menuItems: MenuItem[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchMenuItems = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const items = await getMenuItems();
            setMenuItems(items);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error';
            setError(errorMessage);
            setMenuItems([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMenuItems();
    }, []);

    const value: MenuContextType = {
        menuItems,
        isLoading,
        error,
        refetch: fetchMenuItems,
    };

    return (
        <MenuContext.Provider value={value}>
            {children}
        </MenuContext.Provider>
    );
};

export const useMenu = (): MenuContextType => {
    const context = useContext(MenuContext);
    if (context === undefined) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    return context;
};

