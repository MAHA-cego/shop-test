'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ProductDetails({ product }) {
	const [selectedSize, setSelectedSize] = useState(
		product?.sizes?.[0]?.id || 'default'
	);
	const [selectedColor, setSelectedColor] = useState(
		product?.colors?.[0]?.id || 'default'
	);
	const [isAdding, setIsAdding] = useState(false);
	const router = useRouter();

	const addToCart = async () => {
		setIsAdding(true);

		const cart = JSON.parse(localStorage.getItem('cart')) || [];
		const cartItem = {
			id: `${product.handle}-${selectedSize}-${selectedColor}`,
			name: product.name,
			handle: product.handle,
			price: product.price,
			variantId: selectedSize,
			color: selectedColor,
			quantity: 1,
		};

		const existingIndex = cart.findIndex((item) => item.id === cartItem.id);
		if (existingIndex > -1) {
			cart[existingIndex].quantity += 1;
		} else {
			cart.push(cartItem);
		}

		localStorage.setItem('cart', JSON.stringify(cart));

		setTimeout(() => setIsAdding(false), 1000);
	};

	const buyNow = () => {
		const cart = JSON.parse(localStorage.getItem('cart')) || [];
		const cartItem = {
			id: `${product.handle}-${selectedSize}-${selectedColor}`,
			name: product.name,
			handle: product.handle,
			price: product.price,
			variantId: selectedSize,
			color: selectedColor,
			quantity: 1,
		};

		const existingIndex = cart.findIndex((item) => item.id === cartItem.id);
		if (existingIndex > -1) {
			cart[existingIndex].quantity += 1;
		} else {
			cart.push(cartItem);
		}

		localStorage.setItem('cart', JSON.stringify(cart));
		router.push('/checkout');
	};

	return (
		<div className="space-y-8">
			<div className="pb-6 border-b border-neutral-200">
				<div className="text-3xl font-light tracking-tight mb-2">
					{product.price}
				</div>
				<p className="text-sm text-neutral-500">
					Tax included. Shipping calculated at checkout.
				</p>
			</div>

			{product?.colors && product.colors.length > 1 && (
				<div className="space-y-3">
					<label className="text-sm font-medium block">Color</label>
					<div className="flex flex-wrap gap-2">
						{product.colors.map((color) => (
							<button
								key={color.id}
								type="button"
								onClick={() => setSelectedColor(color.id)}
								className={`px-4 py-2 text-sm border transition-colors ${
									selectedColor === color.id
										? 'border-black bg-black text-white'
										: 'border-neutral-300 hover:border-neutral-400'
								}`}
							>
								{color.name}
							</button>
						))}
					</div>
				</div>
			)}

			{product?.sizes && product.sizes.length > 1 && (
				<div className="space-y-3">
					<label className="text-sm font-medium block">Size</label>
					<div className="grid grid-cols-4 gap-2">
						{product.sizes.map((size) => (
							<button
								key={size.id}
								type="button"
								onClick={() => setSelectedSize(size.id)}
								disabled={!size.inStock}
								className={`py-3 text-sm border transition-colors ${
									!size.inStock
										? 'border-neutral-200 text-neutral-300 cursor-not-allowed line-through'
										: selectedSize === size.id
										? 'border-black bg-black text-white'
										: 'border-neutral-300 hover:border-neutral-400'
								}`}
							>
								{size.name}
							</button>
						))}
					</div>
				</div>
			)}

			<div className="space-y-3 pt-2">
				<button
					onClick={addToCart}
					disabled={isAdding}
					className="w-full py-4 text-sm font-medium border border-black bg-black text-white hover:bg-neutral-800 transition-colors disabled:opacity-50"
				>
					{isAdding ? 'Added ✓' : 'Add to Cart'}
				</button>

				<button
					onClick={buyNow}
					className="w-full py-4 text-sm font-medium border border-neutral-300 hover:border-black transition-colors"
				>
					Buy Now
				</button>
			</div>

			<div className="pt-6 border-t border-neutral-200 space-y-4 text-sm text-neutral-600">
				<div className="flex gap-3">
					<span className="text-neutral-400">✓</span>
					<span>Free shipping on orders over $50</span>
				</div>
				<div className="flex gap-3">
					<span className="text-neutral-400">✓</span>
					<span>Free returns within 30 days</span>
				</div>
				<div className="flex gap-3">
					<span className="text-neutral-400">✓</span>
					<span>Secure payment guaranteed</span>
				</div>
			</div>
		</div>
	);
}
