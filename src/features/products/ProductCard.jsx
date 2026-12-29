import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { toggleFavori } from "../favorites/favoritesSlice";
import { afficherToast } from "../ui/uiSlice";
import { Badge, Button, Price, RatingStars } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductCard({ produit }) {
  const dispatch = useDispatch();
  const quantiteDansPanier = useSelector(
    (state) => state.cart.items.find((i) => i.id === produit.id)?.quantite ?? 0
  );
  const estFavori = useSelector((state) =>
    state.favorites.items.some((i) => i.id === produit.id)
  );

  const epuise = produit.stock === 0 || quantiteDansPanier >= produit.stock;
  const imageSrc =
    produit.images?.[0] || `https://picsum.photos/seed/shoplite-${produit.id}/600/600`;

  function handleAjouter() {
    if (epuise) return;
    dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    dispatch(
      afficherToast({
        type: "succes",
        message: `${produit.titre} ajouté au panier`,
      })
    );
  }

  function handleToggleFavori() {
    dispatch(toggleFavori(produit));
    dispatch(
      afficherToast({
        type: "info",
        message: estFavori
          ? `${produit.titre} retiré des favoris`
          : `${produit.titre} ajouté aux favoris`,
      })
    );
  }

  return (
    <article className={styles.card}>
      <div className={styles.imageLink}>
        <Link to={`/produits/${produit.id}`} aria-label={`Voir ${produit.titre}`}>
          <img
            src={imageSrc}
            alt={produit.titre}
            className={styles.image}
            loading="lazy"
          />
        </Link>
        {produit.stock === 0 && (
          <div className={styles.badgeOverlay}>
            <Badge color="alert">Rupture</Badge>
          </div>
        )}
        <button
          type="button"
          className={`${styles.favBtn} ${estFavori ? styles.favActive : ""}`}
          onClick={handleToggleFavori}
          aria-pressed={estFavori}
          aria-label={estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          {estFavori ? "♥" : "♡"}
        </button>
      </div>

      <div className={styles.body}>
        <Link to={`/produits/${produit.id}`} className={styles.titleLink}>
          {produit.titre}
        </Link>
        <RatingStars note={produit.note} nbAvis={produit.nbAvis} />
        <div className={styles.footer}>
          <Price centimes={produit.prix} size="md" />
          <Button size="sm" onClick={handleAjouter} disabled={epuise}>
            {produit.stock === 0
              ? "Rupture"
              : quantiteDansPanier >= produit.stock
                ? "Max atteint"
                : "Ajouter"}
          </Button>
        </div>
      </div>
    </article>
  );
}
