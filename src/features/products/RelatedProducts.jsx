import ProductGrid from "./ProductGrid";

export default function RelatedProducts({ produits = [] }) {
  if (produits.length === 0) return null;

  return (
    <section style={{ marginTop: "var(--space-10)" }}>
      <h2 style={{ marginBottom: "var(--space-4)" }}>Produits similaires</h2>
      <ProductGrid produits={produits} skeletonCount={4} />
    </section>
  );
}
