type ProductCardProps = {
  name: string;
  price: number;
  category?: string;
  description?: string;
  isAvailable?: boolean;
};

export default function ProductCard({ name, price, category, description, isAvailable }: ProductCardProps) {
  return (
    <article style={{ border: "1px solid #ccc", margin: "15px 0", padding: "15px", borderRadius: "8px" }}>
      <h2>{name}</h2>
      {category && <p><strong>Категория:</strong> {category}</p>}
      <p><strong>Цена:</strong> {price} BYN</p>
      {description && <p>{description}</p>}
      <p>{isAvailable ? "✅ В наличии" : "❌ Нет в наличии"}</p>
      <button style={{ padding: "5px 10px", marginTop: "10px" }}>Купить</button>
    </article>
  );
}