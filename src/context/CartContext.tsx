"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { CartItem, Product, ProductColor, ProductSize } from "@/lib/types";

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, quantity: number, color?: ProductColor, size?: ProductSize) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("nordic_loom_cart");
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart);
        setTimeout(() => {
          setCartItems(items);
        }, 0);
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem("nordic_loom_cart", JSON.stringify(items));
  };

  const addToCart = (product: Product, quantity: number, color?: ProductColor, size?: ProductSize) => {
    // Generate a unique ID based on product, color, and size
    const itemId = `${product.id}-${color?.name || "default"}-${size?.label || "default"}`;

    const existingItemIndex = cartItems.findIndex((item) => item.id === itemId);

    if (existingItemIndex > -1) {
      const updated = [...cartItems];
      updated[existingItemIndex].quantity += quantity;
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        id: itemId,
        product,
        quantity,
        selectedColor: color,
        selectedSize: size,
      };
      saveCart([...cartItems, newItem]);
    }
  };

  const removeFromCart = (itemId: string) => {
    const updated = cartItems.filter((item) => item.id !== itemId);
    saveCart(updated);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const updated = cartItems.map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cartItems.reduce((sum, item) => {
    // Use selected size price if available, otherwise base product price
    const price = item.selectedSize ? item.selectedSize.price : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
