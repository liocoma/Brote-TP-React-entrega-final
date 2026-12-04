import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsService";
import "./ItemListContainer.css";

export const ItemListContainer = () => {
  const [result, setResult] = useState({ products: [], error: null, loading: true });
  const { category } = useParams();

  useEffect(() => {
    let active = true;
    // Carga el catálogo al montar la página; active evita actualizar el estado si ya se desmontó.
    getProducts()
      .then((products) => {
        if (active) setResult({ products, error: null, loading: false });
      })
      .catch((error) => {
        if (active) setResult({ products: [], error: error.message, loading: false });
      });
    return () => { active = false; };
  }, []);

  if (result.loading) return <p className="status-message">Preparando tu rincón verde… 🌱</p>;
  if (result.error) return <p className="status-message">{result.error}</p>;

  // La categoría viene de la URL; sin categoría se muestran todos los productos.
  const filteredProducts = category
    ? result.products.filter((product) => product.category === category)
    : result.products;

  return (
    <section>
      <div className="hero-banner">
        <p className="hero-kicker">Tu casa, un poco más viva</p>
        <h1>Hacé espacio para<br />algo que crece.</h1>
        <p>Plantas, macetas y pequeños detalles verdes para que tu casa se sienta cada vez más tuya.</p>
        <a className="btn bg-primary primary hero-button" href="#catalogo">Explorar productos</a>
      </div>
      <h2 className="section-heading" id="catalogo">Encontrá tu próxima compañera verde</h2>
      <p className="page-intro">Elegidas para sumar vida a tus espacios, sin complicarte.</p>
      <div className="category-links">
        <Link to="/">Ver todo</Link>
        <Link to="/category/interior">Plantas de interior</Link>
        <Link to="/category/macetas">Macetas</Link>
        <Link to="/category/kits">Kits verdes</Link>
      </div>
      {filteredProducts.length ? <ItemList products={filteredProducts} /> : <p className="status-message">Todavía no hay productos en esta categoría.</p>}
    </section>
  );
};
