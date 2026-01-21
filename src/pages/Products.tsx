
// import { business } from '@/content'
import { useEffect, useState } from "react";

// Página Productos/Servicios: muestra texto dinámico y ejemplo de cards.
// Ejemplo de items (en un proyecto real esto vendría de una API o archivo JSON)

type Product = {
  name: string;
  desc: string;
  price: number;
};

export default function Products() {
  const [items, setItems] = useState<Product[]>([]);

  // Al montar el componente, pedimos el JSON desde /public
  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  return (
    <div className="grid grid-3" style={{ marginTop: 16 }}>
      {items.map((it, i) => (
        <div key={i} className="card">
          <h3>{it.name}</h3>
          <p>{it.desc}</p>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <strong>
              {it.price.toLocaleString("es-AR", {
                style: "currency",
                currency: "ARS",
              })}
            </strong>
            <button className="btn">Agregar</button>
          </div>
        </div>
      ))}
    </div>
  );
}


