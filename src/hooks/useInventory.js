import { useState, useEffect } from 'react';

export const useInventory = () => {
    const [inventory, setInventory] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('inventory') || '[]');
        } catch (e) {
            console.error("Failed to load inventory", e);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('inventory', JSON.stringify(inventory));
    }, [inventory]);

    const addToInventory = (item) => {
        setInventory(prev => [...prev, { ...item, purchasedAt: new Date().toISOString() }]);
    };

    const hasItem = (itemId) => {
        return inventory.some(item => item.id === itemId);
    };

    return {
        inventory,
        addToInventory,
        hasItem
    };
};
