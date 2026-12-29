import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { toggleFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import { Button, Price, QuantitySelector, RatingStars } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductInfo({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector((state) =>
    state.favorites.items.some((i) => i.id === produit.id)
  );

  const stockRestant = Math.max(0, produit.stock - quantiteDansPanier);
  const [quantite, setQuantite] = useState(1);

  useEffect(() => {
    setQuantite(1);
  }, [produit.id, stockRestant]);

  function handleAjouter() {
    if (stockRestant <= 0) return;
    dispatch(ajouterAuPanier({ produit, quantite }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${quantite} × ${produit.titre} ajouté au panier`,
      })
    );
  }

  function renderStock() {
    if (produit.stock === 0) {
      return <p className={styles.stockOut}>Rupture de stock</p>;
    }
    if (produit.stock <= 5) {
      return (
        <p className={styles.stockLow}>
          Plus que {produit.stock} en stock !
          {quantiteDansPanier > 0 && ` (${quantiteDansPanier} déjà dans votre panier)`}
        </p>
      );
    }
    return (
      <p className={styles.stockOk}>
        En stock ({produit.stock} disponibles)
        {quantiteDansPanier > 0 && ` · ${quantiteDansPanier} déjà au panier`}
      </p>
    );
  }

  return (
    <div className={styles.infoPanel}>
      <h1>{produit.titre}</h1>
      <RatingStars note={produit.note} nbAvis={produit.nbAvis} showValue />
      <Price centimes={produit.prix} size="lg" />
      {renderStock()}

      <div className={styles.actionRow}>
        {stockRestant > 0 && (
          <QuantitySelector
            value={quantite}
            min={1}
            max={stockRestant}
            onChange={setQuantite}
          />
        )}
        <Button
          size="lg"
          onClick={handleAjouter}
          disabled={produit.stock === 0 || stockRestant === 0}
        >
          {produit.stock === 0
            ? "Rupture de stock"
            : stockRestant === 0
              ? "Stock déjà dans le panier"
              : "Ajouter au panier"}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={() => dispatch(toggleFavori(produit))}
          aria-pressed={estFavori}
          aria-label={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          {estFavori ? "♥ Favori" : "♡ Favori"}
        </Button>
      </div>

      <div className={styles.description}>
        <h2>Description</h2>
        <p>{produit.description}</p>
      </div>
    </div>
  );
}
