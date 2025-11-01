import { storefront } from '@/utils';
import Link from 'next/link';

const gql = String.raw;

const productsQuery = gql`
	query Products {
		products(first: 90) {
			edges {
				node {
					title
					handle
					tags
					priceRange {
						minVariantPrice {
							amount
						}
					}
					media(first: 1) {
						edges {
							node {
								previewImage {
									altText
									url
								}
							}
						}
					}
				}
			}
		}
	}
`;

export default async function HomePage() {
	let products = [];

	try {
		const response = await storefront(productsQuery);
		const { data } = response;

		products =
			data?.products?.edges?.length > 0
				? data.products.edges.map((edge) => {
						const imageNode = edge.node.media.edges[0]?.node?.previewImage;
						return {
							id: edge.node.handle,
							name: edge.node.title,
							href: `/products/${edge.node.handle}`,
							price: `$${edge.node.priceRange.minVariantPrice.amount}`,
							imageSrc: imageNode?.url || '',
							imageAlt: imageNode?.altText || '',
						};
				  })
				: [];
	} catch (error) {
		console.error('Failed to fetch products:', error);
		products = [];
	}

	return (
		<div className="bg-white min-h-screen">
			<nav className="border-b border-neutral-200 sticky top-0 bg-white z-50">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12">
					<div className="flex items-center justify-between h-16">
						<Link
							href="/"
							className="text-lg font-medium tracking-tight"
						>
							STORE
						</Link>

						<div className="flex items-center gap-8">
							<Link
								href="/shop"
								className="text-sm hover:text-neutral-500 transition-colors"
							>
								Shop
							</Link>
							<Link
								href="/about"
								className="text-sm hover:text-neutral-500 transition-colors"
							>
								About
							</Link>
							<Link
								href="/cart"
								className="text-sm hover:text-neutral-500 transition-colors"
							>
								Cart
							</Link>
						</div>
					</div>
				</div>
			</nav>

			<section className="border-b border-neutral-200">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
					<h1 className="text-[clamp(3rem,10vw,8rem)] font-light tracking-tight leading-[0.9] mb-6">
						negro
					</h1>
					<p className="text-lg text-neutral-600 max-w-md mb-8">
						Quality products for modern living. Simple, timeless, essential.
					</p>
					<Link
						href="#products"
						className="inline-block text-sm border-b border-black pb-1 hover:text-neutral-500 transition-colors"
					>
						Explore Collection
					</Link>
				</div>
			</section>
			<section
				id="products"
				className="py-16 lg:py-24"
			>
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12">
					<div className="mb-12">
						<h2 className="text-2xl font-light tracking-tight mb-2">
							All Products
						</h2>
						<p className="text-sm text-neutral-500">{products.length} items</p>
					</div>

					<div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-16">
						{products.map((product) => (
							<Link
								key={product.id}
								href={product.href}
								className="group"
							>
								<div className="aspect-square mb-4 overflow-hidden bg-neutral-50">
									<img
										alt={product.imageAlt}
										src={product.imageSrc}
										className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
									/>
								</div>
								<h3 className="text-sm font-medium tracking-tight mb-1 group-hover:text-neutral-500 transition-colors">
									{product.name}
								</h3>
								<p className="text-sm text-neutral-600">{product.price}</p>
							</Link>
						))}
					</div>
				</div>
			</section>

			<section className="border-t border-neutral-200 bg-neutral-50">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
					<div className="max-w-md mx-auto text-center">
						<h2 className="text-2xl font-light tracking-tight mb-4">
							Stay Updated
						</h2>
						<p className="text-sm text-neutral-600 mb-8">
							New products and stories. No spam.
						</p>
						<div className="flex gap-2">
							<input
								type="email"
								placeholder="Your email"
								className="flex-1 px-4 py-3 text-sm border border-neutral-300 focus:outline-none focus:border-black transition-colors"
							/>
							<button className="px-6 py-3 text-sm bg-black text-white hover:bg-neutral-800 transition-colors">
								Subscribe
							</button>
						</div>
					</div>
				</div>
			</section>

			<footer className="border-t border-neutral-200">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
					<div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
						<div>
							<h3 className="text-sm font-medium mb-4">Shop</h3>
							<ul className="space-y-2 text-sm text-neutral-600">
								<li>
									<Link
										href="/new"
										className="hover:text-black transition-colors"
									>
										New Arrivals
									</Link>
								</li>
								<li>
									<Link
										href="/bestsellers"
										className="hover:text-black transition-colors"
									>
										Best Sellers
									</Link>
								</li>
								<li>
									<Link
										href="/sale"
										className="hover:text-black transition-colors"
									>
										Sale
									</Link>
								</li>
							</ul>
						</div>
						<div>
							<h3 className="text-sm font-medium mb-4">About</h3>
							<ul className="space-y-2 text-sm text-neutral-600">
								<li>
									<Link
										href="/about"
										className="hover:text-black transition-colors"
									>
										Our Story
									</Link>
								</li>
								<li>
									<Link
										href="/contact"
										className="hover:text-black transition-colors"
									>
										Contact
									</Link>
								</li>
							</ul>
						</div>
						<div>
							<h3 className="text-sm font-medium mb-4">Help</h3>
							<ul className="space-y-2 text-sm text-neutral-600">
								<li>
									<Link
										href="/shipping"
										className="hover:text-black transition-colors"
									>
										Shipping
									</Link>
								</li>
								<li>
									<Link
										href="/returns"
										className="hover:text-black transition-colors"
									>
										Returns
									</Link>
								</li>
								<li>
									<Link
										href="/faq"
										className="hover:text-black transition-colors"
									>
										FAQ
									</Link>
								</li>
							</ul>
						</div>
						<div>
							<h3 className="text-sm font-medium mb-4">Follow</h3>
							<ul className="space-y-2 text-sm text-neutral-600">
								<li>
									<Link
										href="#"
										className="hover:text-black transition-colors"
									>
										Instagram
									</Link>
								</li>
								<li>
									<Link
										href="#"
										className="hover:text-black transition-colors"
									>
										Twitter
									</Link>
								</li>
							</ul>
						</div>
					</div>
					<div className="pt-8 border-t border-neutral-200 text-sm text-neutral-500">
						© 2024 e-shop
					</div>
				</div>
			</footer>
		</div>
	);
}
