"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, cartSubtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="pt-32 md:pt-40 pb-20 px-6 md:px-16 max-w-[1440px] mx-auto">
      <h1 className="font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight mb-12 md:mb-16 text-primary">
        Shopping Bag
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-24 bg-surface-container-low rounded-sm border border-outline-variant/30 max-w-2xl mx-auto px-6">
          <ShoppingBag className="w-12 h-12 text-on-surface-variant/40 mx-auto mb-6" strokeWidth={1} />
          <h2 className="font-serif text-2xl mb-4 text-primary">Your bag is empty</h2>
          <p className="font-sans text-base text-on-surface-variant mb-8 max-w-sm mx-auto">
            You haven&apos;t added any items to your collection yet. Explore our handcrafted pieces.
          </p>
          <Link
            href="/collections"
            className="inline-block bg-primary text-on-primary font-sans text-[10px] font-semibold px-12 py-5 uppercase tracking-[0.25em] hover:opacity-90 transition-all"
          >
            Explore the Archive
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-20">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-0">
            <AnimatePresence initial={false}>
              {cartItems.map((item, i) => {
                const itemPrice = item.selectedSize ? item.selectedSize.price : item.product.price;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`flex gap-6 md:gap-8 py-8 md:py-10 ${
                        i > 0 ? "border-t border-outline-variant/30" : ""
                      }`}
                    >
                      <div className="w-28 md:w-36 aspect-[3/4] overflow-hidden rounded-sm bg-surface-container-low flex-shrink-0 relative">
                        <Image
                          src={item.product.image}
                          alt={item.product.imageAlt}
                          fill
                          className="object-cover"
                          sizes="144px"
                        />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-serif text-lg md:text-xl mb-1 text-primary">
                                {item.product.name}
                              </h3>
                              <p className="font-sans text-sm text-on-surface-variant">
                                {item.product.subtitle}
                              </p>
                              {item.selectedColor && (
                                <p className="font-sans text-[11px] text-on-surface-variant/80 mt-1 uppercase tracking-wider">
                                  Color: <span className="font-semibold">{item.selectedColor.name}</span>
                                </p>
                              )}
                              {item.selectedSize && (
                                <p className="font-sans text-[11px] text-on-surface-variant/80 mt-0.5 uppercase tracking-wider">
                                  Size: <span className="font-semibold">{item.selectedSize.label} ({item.selectedSize.dimensions})</span>
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="opacity-40 hover:opacity-100 transition-opacity"
                              aria-label="Remove item"
                            >
                              <X className="w-4 h-4 text-primary" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-between items-end mt-4">
                          <div className="flex items-center gap-4 border border-outline-variant/50 px-3 py-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 opacity-60 hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                            </button>
                            <span className="font-sans text-sm w-6 text-center text-primary">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 opacity-60 hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-primary">
                            {item.product.currency}{(itemPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-surface-container-low p-8 md:p-10 rounded-sm border border-outline-variant/30">
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-8 text-primary">
                Order Summary
              </h2>
              <div className="space-y-4 mb-8 border-b border-outline-variant/30 pb-8">
                <div className="flex justify-between font-sans text-base text-primary">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span>€{cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-sans text-base text-primary">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-on-surface-variant italic text-sm">
                    Complimentary
                  </span>
                </div>
              </div>
              <div className="flex justify-between font-serif text-xl mb-10 text-primary">
                <span>Total</span>
                <span>€{cartSubtotal.toLocaleString()}</span>
              </div>
              <Link
                href="/checkout"
                className="block w-full bg-primary text-on-primary font-sans text-[10px] font-semibold px-14 py-6 uppercase tracking-[0.3em] hover:opacity-90 transition-all text-center"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/collections"
                className="block w-full text-center mt-6 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant hover:text-primary transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
