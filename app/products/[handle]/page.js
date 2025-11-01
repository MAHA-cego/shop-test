import { storefront } from '@/utils';
import ProductDetails from './ProductDetails';
import Link from 'next/link';

const gql = String.raw;

const productQuery = (handle) => gql`
  query ProductByHandle {
    productByHandle(handle: "${handle}") {
      title
      handle
      descriptionHtml
      tags
      priceRange {
        minVariantPrice {
          amount
        }
      }
      media(first: 4) {
        edges {
          node {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            availableForSale
          }
        }
      }
    }
  }
`;

export default async function ProductPage({ params }) {
	const { handle } = await params;
	let product = null;

	try {
		const { data } = await storefront(productQuery(handle));
		const p = data?.productByHandle;

		if (p) {
			const images = p.media.edges.map((edge) => ({
				src: edge.node.image.url,
				alt: edge.node.image.altText || p.title,
			}));

			const sizes = p.variants.edges.map((v) => ({
				id: v.node.id,
				name: v.node.title,
				inStock: v.node.availableForSale,
			}));

			const colors = p.tags
				.filter((t) => t.toLowerCase().startsWith('color:'))
				.map((t) => ({
					id: t.split(':')[1].trim().toLowerCase(),
					name: t.split(':')[1].trim(),
				}));

			product = {
				name: p.title,
				handle: p.handle,
				price: `$${p.priceRange.minVariantPrice.amount}`,
				images: images.length > 0 ? images : [{ src: '', alt: p.title }],
				sizes:
					sizes.length > 0
						? sizes
						: [{ id: 'default', name: 'Default', inStock: true }],
				colors: colors.length > 0 ? colors : [],
				description: p.descriptionHtml || '',
			};
		}
	} catch (err) {
		console.error('Failed to fetch product:', err);
	}

	if (!product) {
		return (
			<div className="min-h-screen bg-white flex items-center justify-center">
				<div className="text-center">
					<div className="text-6xl font-light mb-4">404</div>
					<div className="text-lg text-neutral-600 mb-8">Product not found</div>
					<Link
						href="/"
						className="inline-block text-sm border-b border-black pb-1 hover:text-neutral-500 transition-colors"
					>
						Return to shop
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white min-h-screen">
			<div className="border-b border-neutral-200">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-4">
					<div className="flex items-center gap-2 text-sm text-neutral-500">
						<Link
							href="/"
							className="hover:text-black transition-colors"
						>
							Home
						</Link>
						<span>/</span>
						<Link
							href="/shop"
							className="hover:text-black transition-colors"
						>
							Shop
						</Link>
						<span>/</span>
						<span className="text-black">{product.name}</span>
					</div>
				</div>
			</div>

			<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-20">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
					<div className="space-y-4">
						{product.images.map((img, i) => (
							<div
								key={i}
								className="bg-neutral-50 overflow-hidden"
							>
								<img
									src={img.src}
									alt={img.alt}
									className="w-full aspect-square object-cover"
								/>
							</div>
						))}
					</div>

					<div className="lg:sticky lg:top-24 lg:self-start">
						<h1 className="text-3xl lg:text-4xl font-light tracking-tight mb-6">
							{product.name}
						</h1>

						{product.description && (
							<div
								className="prose prose-sm text-neutral-600 mb-8 leading-relaxed"
								dangerouslySetInnerHTML={{ __html: product.description }}
							/>
						)}

						<ProductDetails product={product} />
					</div>
				</div>
			</div>

			<div className="border-t border-neutral-200 bg-neutral-50">
				<div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-12">
						<div className="text-center">
							<h3 className="text-sm font-medium mb-2">Free Shipping</h3>
							<p className="text-sm text-neutral-600">On orders over $50</p>
						</div>
						<div className="text-center">
							<h3 className="text-sm font-medium mb-2">Easy Returns</h3>
							<p className="text-sm text-neutral-600">30 day return policy</p>
						</div>
						<div className="text-center">
							<h3 className="text-sm font-medium mb-2">Support</h3>
							<p className="text-sm text-neutral-600">24/7 customer service</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
