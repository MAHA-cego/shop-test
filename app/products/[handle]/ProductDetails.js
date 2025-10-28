"use client";

import { useRouter } from "next/navigation";

export default function ProductDetails({ product }) {
  const defaultVariantId = product?.sizes?.[0]?.id || "default";

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItem = {
      id: `${product.handle}-${defaultVariantId}`,
      name: product.name,
      handle: product.handle,
      price: product.price,
      variantId: defaultVariantId,
      quantity: 1,
    };

    const existingIndex = cart.findIndex((item) => item.id === cartItem.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  };

  const router = useRouter();

  const buyNow = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItem = {
      id: `${product.handle}-${defaultVariantId}`,
      name: product.name,
      handle: product.handle,
      price: product.price,
      variantId: defaultVariantId,
      quantity: 1,
    };

    const existingIndex = cart.findIndex((item) => item.id === cartItem.id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    router.push("/checkout");
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addToCart();
      }}
      className="mt-6 space-y-6"
    >
      <button
        type="submit"
        className="mt-4 w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
      >
        Add to Cart
      </button>
      <button
        type="button"
        onClick={buyNow}
        className="mt-2 w-full rounded-md bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
      >
        Buy now
      </button>
    </form>
  );
}
