import { storefront } from "@/utils";
import ProductDetails from "./ProductDetails";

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
        .filter((t) => t.toLowerCase().startsWith("color:"))
        .map((t) => ({
          id: t.split(":")[1].trim().toLowerCase(),
          name: t.split(":")[1].trim(),
          classes: "bg-gray-200",
        }));

      product = {
        name: p.title,
        handle: p.handle,
        price: `$${p.priceRange.minVariantPrice.amount}`,
        images: images.length > 0 ? images : [{ src: "", alt: p.title }],
        sizes:
          sizes.length > 0
            ? sizes
            : [{ id: "default", name: "Default", inStock: true }],
        colors:
          colors.length > 0
            ? colors
            : [{ id: "default", name: "Default", classes: "bg-gray-200" }],
        description: p.descriptionHtml || "",
        highlights: ["High-quality product", "Made for comfort"],
        details: "Additional details here",
      };
    }
  } catch (err) {
    console.error("Failed to fetch product:", err);
  }

  if (!product) {
    return <div className="p-8 text-center">Product not found.</div>;
  }

  return (
    <div className="bg-white px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto text-black mt-12 rounded">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-xl mt-2">{product.price}</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {product.images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className="rounded-lg object-cover w-full h-64"
          />
        ))}
      </div>
      <div className="mt-6 prose max-w-none">
        <div dangerouslySetInnerHTML={{ __html: product.description }} />
      </div>
      <ProductDetails product={product} />
    </div>
  );
}
