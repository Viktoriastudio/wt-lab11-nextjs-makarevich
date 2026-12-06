import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  isAvailable: boolean;
};

async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/products`, { cache: "no-store" });
  return response.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Товары</h1>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          description={product.description}
          isAvailable={product.isAvailable}
        />
      ))}
    </main>
  );
}