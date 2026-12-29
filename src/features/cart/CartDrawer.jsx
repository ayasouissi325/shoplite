import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fermerPanier } from "../ui/uiSlice";
import {
  selectItems,
  selectNombreArticles,
  selectSousTotal,
  selectManquantLivraisonGratuite,
} from "./cartSelectors";
import { Button, Price, EmptyState } from "../../components/ui";
import styles from "./CartDrawer.module.css";

export default function CartDrawer() {
  const open = useSelector((state) => state.ui.cartDrawerOpen);
  const items = useSelector(selectItems);
  const nb = useSelector(selectNombreArticles);
  const sousTotal = useSelector(selectSousTotal);
  const manquant = useSelector(selectManquantLivraisonGratuite);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === "Escape") dispatch(fermerPanier());
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, dispatch]);

  if (!open) return null;

  function goTo(path) {
    dispatch(fermerPanier());
    navigate(path);
  }

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) dispatch(fermerPanier());
      }}
    >
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label="Aperçu du panier">
        <div className={styles.header}>
          <h2>Mon panier ({nb})</h2>
          <button
            type="button"
            className={styles.close}
            onClick={() => dispatch(fermerPanier())}
            aria-label="Fermer le panier"
          >
            ×
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <EmptyState
              icon="🛒"
              titre="Votre panier est vide"
              message="Ajoutez des créations artisanales pour commencer."
              action={
                <Button onClick={() => goTo("/produits")}>Découvrir nos produits</Button>
              }
            />
          ) : (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id} className={styles.item}>
                  <img
                    src={item.image || `https://picsum.photos/seed/shoplite-${item.id}/120/120`}
                    alt={item.titre}
                    className={styles.thumb}
                  />
                  <div className={styles.info}>
                    <Link
                      to={`/produits/${item.id}`}
                      onClick={() => dispatch(fermerPanier())}
                      className={styles.itemTitle}
                    >
                      {item.titre}
                    </Link>
                    <div className={styles.meta}>
                      <span>Qté : {item.quantite}</span>
                      <Price centimes={item.prix * item.quantite} size="sm" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            {manquant > 0 ? (
              <p className={styles.shippingHint}>
                Plus que <strong>{<Price centimes={manquant} size="sm" />}</strong> pour la
                livraison gratuite !
              </p>
            ) : (
              <p className={styles.shippingFree}>✓ Vous bénéficiez de la livraison gratuite</p>
            )}
            <div className={styles.totalRow}>
              <span>Sous-total</span>
              <Price centimes={sousTotal} size="md" />
            </div>
            <div className={styles.actions}>
              <Button variant="secondary" fullWidth onClick={() => goTo("/panier")}>
                Voir le panier
              </Button>
              <Button fullWidth onClick={() => goTo("/commande")}>
                Commander
              </Button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
