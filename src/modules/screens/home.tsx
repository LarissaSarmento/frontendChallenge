import { useEffect, useState } from "react";
import { api } from "../../services/api";

type Product = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  price_in_cents: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/products")
      .then((response) => {
        setProducts(response.data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Carregando produtos...</h3>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Produtos</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              width: 250,
              padding: 10,
              border: "1px solid #ccc",
              borderRadius: 8,
            }}
          >
            <img
              src={product.image_url}
              alt={product.name}
              style={{ width: "100%", borderRadius: 8 }}
            />

            <h3>{product.name}</h3>
            <p style={{ fontSize: 14 }}>{product.description}</p>

            <strong>
              R$
              {(product.price_in_cents / 100).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}
