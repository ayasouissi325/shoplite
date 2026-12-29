import ProductCard from "./ProductCard";
import { Skeleton } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductGrid({ produits = [], chargement = false, skeletonCount = 12 }) {
  if (chargement) {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Chargement des produits">
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <Skeleton key={idx} forme="card" />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {produits.map((produit) => (
        <ProductCard key={produit.id} produit={produit} />
      ))}
    </div>
  );
}
