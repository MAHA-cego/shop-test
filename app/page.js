import { storefront } from "@/utils";
import Link from "next/link";

const gql = String.raw;

const productsQuery = gql`
  query Products {
    products(first: 4) {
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

export default async function Niga() {
  let products = [];

  try {
    const response = await storefront(productsQuery);
    console.log("Shopify response:", response);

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
              imageSrc: imageNode?.url || "",
              imageAlt: imageNode?.altText || "",
            };
          })
        : [];
  } catch (error) {
    console.error("Failed to fetch products from Shopify:", error);
    products = [];
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <Link key={product.id} href={product.href} className="group">
              <img
                alt={product.imageAlt}
                src={product.imageSrc}
                className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8"
              />
              <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {product.price}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
