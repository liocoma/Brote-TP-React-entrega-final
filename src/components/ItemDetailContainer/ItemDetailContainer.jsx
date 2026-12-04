import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsService";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, item: null, error: null, loading: true });

  useEffect(() => {
    let active = true;
    // Busca el producto indicado por la URL y evita actualizar el estado al salir de la página.
    getProductById(id)
      .then((item) => {
        if (!item) throw new Error("Producto no encontrado");
        if (active) setResult({ id, item, error: null, loading: false });
      })
      .catch((error) => {
        if (active) setResult({ id, item: null, error: error.message, loading: false });
      });
    return () => { active = false; };
  }, [id]);

  const current = result.id === id ? result : { loading: true, item: null, error: null };
  if (current.loading) return <p className="status-message">Cargando producto…</p>;
  if (current.error) return <p className="status-message">{current.error}</p>;

  return (
    <section>
      <h1>Conocé tu próxima planta</h1>
      <div className="products-container">
        <ItemDetail item={current.item} />
      </div>
    </section>
  );
};
