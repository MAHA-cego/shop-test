"use client";

import { useEffect, useState } from "react";
import { storefront } from "@/utils";
import Link from "next/link";

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [checkoutUrl, setCheckoutUrl] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const total = cart.reduce(
    (sum, item) =>
      sum + parseFloat(item.price.replace("$", "")) * item.quantity,
    0
  );

  const handleCheckout = async () => {
    try {
      const lineItems = cart.map((item) => ({
        variantId: item.variantId,
        quantity: item.quantity,
      }));

      const mutation = `
        mutation CheckoutCreate($lineItems: [CheckoutLineItemInput!]!) {
          checkoutCreate(input: { lineItems: $lineItems }) {
            checkout {
              webUrl
            }
          }
        }
      `;

      const { data } = await storefront(mutation, { lineItems });

      const url = data.checkoutCreate.checkout.webUrl;
      setCheckoutUrl(url);

      // Redirect to Shopify checkout
      window.location.href = url;
    } catch (err) {
      console.error("Failed to create checkout:", err);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link
          href="/"
          className="text-indigo-600 hover:text-indigo-500 underline"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded shadow mt-10 text-black">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b pb-4"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-500">Qty: {item.quantity}</p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-medium">
                $
                {(
                  parseFloat(item.price.replace("$", "")) * item.quantity
                ).toFixed(2)}
              </p>
              <button
                onClick={() => {
                  const updated = cart.filter((c) => c.id !== item.id);
                  setCart(updated);
                  localStorage.setItem("cart", JSON.stringify(updated));
                }}
                className="text-sm text-red-600 hover:underline"
                aria-label={`Remove ${item.name}`}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between font-bold text-lg">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="mt-6 w-full bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
      >
        Proceed to Shopify Checkout
      </button>
    </div>
  );
}
