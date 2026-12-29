import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { changerQuantite, retirerDuPanier } from "./cartSlice";
import { afficherToast } from "../ui/uiSlice";
import { ConfirmDialog, Price, QuantitySelector } from "../../components/ui";
import styles from "./Cart.module.css";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleChangeQty(newQty) {
    dispatch(changerQuantite({ id: item.id, quantite: newQty }));
  }

  function handleConfirmDelete() {
    dispatch(retirerDuPanier(item.id));
    dispatch(afficherToast({ type: "info", message: `${item.titre} retiré du panier` }));
    setConfirmOpen(false);
  }

  return (
    <>
      <article className={styles.item}>
        <img
          src={item.image || `https://picsum.photos/seed/shoplite-${item.id}/160/160`}
          alt={item.titre}
          className={styles.thumb}
        />
        <div className={styles.info}>
          <Link to={`/produits/${item.id}`} className={styles.title}>
            {item.titre}
          </Link>
          <span className={styles.unitPrice}>
            Prix unitaire : <Price centimes={item.prix} size="sm" />
          </span>
          {item.quantite >= item.stock && (
            <span style={{ fontSize: "var(--font-size-xs)", color: "var(--color-alert)" }}>
              Quantité maximale atteinte ({item.stock} en stock)
            </span>
          )}
        </div>

        <div className={styles.controls}>
          <QuantitySelector
            value={item.quantite}
            min={1}
            max={item.stock}
            onChange={handleChangeQty}
            onDecrementAtMin={() => setConfirmOpen(true)}
            ariaLabel={`Quantité pour ${item.titre}`}
          />
          <Price centimes={item.prix * item.quantite} size="md" />
          <button
            type="button"
            className={styles.removeBtn}
            onClick={() => setConfirmOpen(true)}
            aria-label={`Supprimer ${item.titre} du panier`}
          >
            ×
          </button>
        </div>
      </article>

      <ConfirmDialog
        ouverte={confirmOpen}
        titre="Supprimer l'article"
        message={`Voulez-vous retirer « ${item.titre} » de votre panier ?`}
        labelConfirmer="Supprimer"
        onConfirmer={handleConfirmDelete}
        onAnnuler={() => setConfirmOpen(false)}
      />
    </>
  );
}
