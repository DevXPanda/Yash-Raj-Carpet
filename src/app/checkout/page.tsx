"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingBag, ArrowRight, ShieldCheck, CreditCard } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  // Form states
  const [shippingForm, setShippingForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    email: "",
  });

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const [orderNumber, setOrderNumber] = useState("");

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      shippingForm.firstName &&
      shippingForm.lastName &&
      shippingForm.address &&
      shippingForm.city &&
      shippingForm.postalCode &&
      shippingForm.email
    ) {
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentForm.cardNumber && paymentForm.expiry && paymentForm.cvc) {
      // Generate a dummy order number
      const num = `NL-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderNumber(num);
      setStep(3);
      clearCart();
    }
  };

  if (step === 3) {
    return (
      <div className="pt-32 md:pt-40 pb-20 px-6 md:px-16 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-surface-container-low p-10 md:p-14 border border-outline-variant/30 rounded-lg text-center"
        >
          <div className="w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-md">
            <Check className="w-8 h-8" />
          </div>
          <span className="font-sans text-[10px] font-semibold tracking-[0.4em] uppercase opacity-50 block mb-4">
            TRANSACTION SECURED
          </span>
          <h1 className="font-serif text-3xl md:text-4xl mb-4 text-primary">
            Order Confirmed
          </h1>
          <p className="font-sans text-base text-on-surface-variant mb-6">
            Thank you for commissioning your heirloom piece. Your order has been placed in our atelier queue.
          </p>
          <div className="bg-surface p-6 border border-outline-variant/20 rounded-sm inline-block mb-10 text-left w-full space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium">Order Number:</span>
              <span className="font-bold text-primary">{orderNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium">Notification:</span>
              <span className="text-primary">{shippingForm.email}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium">Delivery Est:</span>
              <span className="text-primary font-medium">8–12 weeks</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/track-order"
              className="bg-primary text-on-primary font-sans text-[10px] font-semibold px-10 py-5 uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Track Order <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/collections"
              className="border border-primary/20 font-sans text-[10px] font-semibold px-10 py-5 uppercase tracking-widest hover:bg-surface-container-low transition-all"
            >
              Back to Collections
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 md:pt-40 pb-20 px-6 md:px-16 max-w-xl mx-auto text-center">
        <div className="bg-surface-container-low p-10 md:p-12 rounded-sm border border-outline-variant/30">
          <ShoppingBag className="w-12 h-12 text-on-surface-variant/40 mx-auto mb-6" strokeWidth={1} />
          <h2 className="font-serif text-2xl mb-4 text-primary">Your checkout is empty</h2>
          <p className="font-sans text-sm text-on-surface-variant mb-8 leading-relaxed">
            Please add items to your shopping bag before proceeding to checkout.
          </p>
          <Link
            href="/collections"
            className="inline-block bg-primary text-on-primary font-sans text-[10px] font-semibold px-10 py-5 uppercase tracking-[0.25em] hover:opacity-90 transition-all"
          >
            Go to Archive
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 md:pt-40 pb-20 px-6 md:px-16 max-w-[1440px] mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-between max-w-xl mb-12 border-b border-outline-variant/30 pb-6">
        <div className="flex items-center gap-3">
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center font-sans text-xs ${
              step === 1 ? "bg-primary text-on-primary font-bold" : "bg-outline-variant/40 text-primary"
            }`}
          >
            1
          </span>
          <span className={`font-sans text-[10px] font-semibold tracking-widest uppercase ${step === 1 ? "text-primary" : "text-on-surface-variant/60"}`}>
            Shipping
          </span>
        </div>
        <div className="w-12 h-px bg-outline-variant/30" />
        <div className="flex items-center gap-3">
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center font-sans text-xs ${
              step === 2 ? "bg-primary text-on-primary font-bold" : "bg-outline-variant/40 text-primary"
            }`}
          >
            2
          </span>
          <span className={`font-sans text-[10px] font-semibold tracking-widest uppercase ${step === 2 ? "text-primary" : "text-on-surface-variant/60"}`}>
            Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20">
        {/* Forms Canvas */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-2xl mb-8 text-primary">Shipping Address</h2>
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={shippingForm.firstName}
                        onChange={handleShippingChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={shippingForm.lastName}
                        onChange={handleShippingChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={shippingForm.address}
                      onChange={handleShippingChange}
                      className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={shippingForm.city}
                        onChange={handleShippingChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        required
                        value={shippingForm.postalCode}
                        onChange={handleShippingChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={shippingForm.email}
                      onChange={handleShippingChange}
                      className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary font-sans text-[10px] font-semibold px-14 py-5 uppercase tracking-[0.3em] hover:opacity-90 transition-all text-center mt-6"
                  >
                    Continue to Payment
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-between items-center mb-8 border-b border-outline-variant/30 pb-4">
                  <h2 className="font-serif text-2xl text-primary">Secure Payment</h2>
                  <button
                    onClick={() => setStep(1)}
                    className="font-sans text-[10px] font-semibold tracking-widest text-on-surface-variant uppercase hover:text-primary transition-colors"
                  >
                    Back to Shipping
                  </button>
                </div>
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div>
                    <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      defaultValue={`${shippingForm.firstName} ${shippingForm.lastName}`}
                      className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary flex justify-between">
                      <span>Card Number</span>
                      <CreditCard className="w-4 h-4 opacity-50" />
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      placeholder="•••• •••• •••• ••••"
                      value={paymentForm.cardNumber}
                      onChange={handlePaymentChange}
                      className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary placeholder:opacity-30"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        Expiry
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        required
                        placeholder="MM / YY"
                        value={paymentForm.expiry}
                        onChange={handlePaymentChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary placeholder:opacity-30"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase block mb-1 opacity-60 text-primary">
                        CVC
                      </label>
                      <input
                        type="text"
                        name="cvc"
                        required
                        placeholder="•••"
                        value={paymentForm.cvc}
                        onChange={handlePaymentChange}
                        className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-sans text-base text-primary placeholder:opacity-30"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-surface-container-low border border-outline-variant/30 rounded-sm">
                    <ShieldCheck className="w-5 h-5 text-secondary" />
                    <p className="font-sans text-[11px] text-on-surface-variant leading-normal">
                      Your transaction is encrypted using industry standard SSL protocols. CarpetByYRC does not store credit card details.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary font-sans text-[10px] font-semibold px-14 py-5 uppercase tracking-[0.3em] hover:opacity-90 transition-all text-center mt-6"
                  >
                    Place Commission Order
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="bg-surface-container-low p-8 md:p-10 rounded-sm border border-outline-variant/30">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-8 text-primary">
              Your Order
            </h2>
            <div className="space-y-6 mb-8 pb-8 border-b border-outline-variant/30 max-h-[300px] overflow-y-auto pr-2">
              {cartItems.map((item) => {
                const itemPrice = item.selectedSize ? item.selectedSize.price : item.product.price;
                return (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="text-sm">
                      <h4 className="font-serif text-primary font-medium">{item.product.name}</h4>
                      <p className="text-on-surface-variant text-xs mt-0.5">
                        {item.selectedSize?.label || "Standard"} — {item.selectedColor?.name || "Original"}
                      </p>
                      <p className="text-on-surface-variant/80 text-xs mt-1">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-sans text-xs text-primary font-semibold">
                      €{(itemPrice * item.quantity).toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="space-y-3 mb-8 pb-8 border-b border-outline-variant/30">
              <div className="flex justify-between font-sans text-base text-primary">
                <span className="text-on-surface-variant">Subtotal</span>
                <span>€{cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-sans text-base text-primary">
                <span className="text-on-surface-variant">Shipping</span>
                <span className="italic text-sm text-on-surface-variant">Complimentary</span>
              </div>
            </div>
            <div className="flex justify-between font-serif text-2xl text-primary">
              <span>Total</span>
              <span>€{cartSubtotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
