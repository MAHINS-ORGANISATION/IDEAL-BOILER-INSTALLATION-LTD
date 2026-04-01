import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

type CartContextValue = {
  /** itemId → quantity */
  qty: Record<string, number>;
  /** Sum of all line quantities */
  totalItems: number;
  addOne: (itemId: string) => void;
  bump: (itemId: string, delta: number) => void;
  removeLine: (itemId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQty] = useState<Record<string, number>>({});

  const totalItems = useMemo(
    () => Object.values(qty).reduce((acc, n) => acc + (Number.isFinite(n) ? n : 0), 0),
    [qty]
  );

  const addOne = useCallback((itemId: string) => {
    setQty((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
  }, []);

  const bump = useCallback((itemId: string, delta: number) => {
    setQty((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) delete copy[itemId];
      else copy[itemId] = next;
      return copy;
    });
  }, []);

  const removeLine = useCallback((itemId: string) => {
    setQty((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  }, []);

  const clearCart = useCallback(() => {
    setQty({});
  }, []);

  const value = useMemo(
    () => ({
      qty,
      totalItems,
      addOne,
      bump,
      removeLine,
      clearCart,
    }),
    [qty, totalItems, addOne, bump, removeLine, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
