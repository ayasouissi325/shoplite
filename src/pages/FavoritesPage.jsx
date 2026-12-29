import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ajouterAuPanier } from "../features/cart/cartSlice";
import { afficherToast } from "../features/ui/uiSlice";
import ProductGrid from "../features/products/ProductGrid";
import { Button, EmptyState } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function FavoritesPage() {
  useDocumentTitle("Favoris");
  const dispatch = useDispatch();
  const favoris = useSelector((state) => state.favorites.items);
  const enStock = favoris.filter((p) => p.stock > 0);

  function handleAddAll() {
    enStock.forEach((produit) => {
      dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    });
    dispatch(
      afficherToast({
        type: "succes",
        message: `${enStock.length} produit(s) en stock ajouté(s) au panier`,
      })
    );
  }

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h1>Mes favoris ({favoris.length})</h1>
        {enStock.length > 0 && (
          <Button onClick={handleAddAll}>
            Tout ajouter au panier ({enStock.length} en stock)
          </Button>
        )}
      </div>

      {favoris.length === 0 ? (
        <EmptyState
          icon="♡"
          titre="Aucun produit favori"
          message="Cliquez sur le cœur d'un produit pour le retrouver ici facilement."
          action={
            <Link to="/produits">
              <Button>Explorer le catalogue</Button>
            </Link>
          }
        />
      ) : (
        <ProductGrid produits={favoris} />
      )}
    </div>
  );
}
