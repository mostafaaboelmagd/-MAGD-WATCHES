import { createContext, useContext, useState, useEffect, useRef } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('magd_watches_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(null);

  const toastTimerRef = useRef(null);
  const openDrawerTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('magd_watches_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (openDrawerTimerRef.current) clearTimeout(openDrawerTimerRef.current);
    };
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

    // 1. إظهار رسالة تأكيد الإضافة فوراً
    setAddedToast(product?.name_ar ? `تم إضافة "${product.name_ar}" إلى السلة` : 'تم الإضافة إلى السلة');
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setAddedToast(null);
    }, 2400);

    // 2. فتح مودال/درج السلة بعد ظهور الرسالة بمدة قصيرة
    if (openDrawerTimerRef.current) clearTimeout(openDrawerTimerRef.current);
    openDrawerTimerRef.current = setTimeout(() => {
      setIsCartOpen(true);
    }, 700);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        addedToast,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);