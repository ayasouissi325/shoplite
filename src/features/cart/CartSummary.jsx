import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectPromo,
  selectManquantLivraisonGratuite,
} from "./cartSelectors";
import { formatPrix } from "../../utils/formatPrix";
import PromoCodeForm from "./PromoCodeForm";
import { Button, Price } from "../../components/ui";
import styles from "./Cart.module.css";

export default function CartSummary({ afficherBouton = true, afficherPromo = true }) {
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const total = useSelector(selectTotal);
  const promo = useSelector(selectPromo);
  const manquant = useSelector(selectManquantLivraisonGratuite);

  return (
    <aside className={styles.summary} aria-label="Récapitulatif de la commande">
      <h2>Récapitulatif</h2>

      <div className={styles.row}>
        <span>Sous-total</span>
        <Price centimes={sousTotal} size="sm" />
      </div>

      <div className={styles.row}>
        <span>Livraison</span>
        {livraison === 0 ? (
          <strong style={{ color: "var(--color-success)" }}>Gratuite</strong>
        ) : (
          <Price centimes={livraison} size="sm" />
        )}
      </div>

      {promo && remise > 0 && (
        <div className={`${styles.row} ${styles.discountRow}`}>
          <span>Remise ({promo.pourcentage} %)</span>
          <span>−{formatPrix(remise)}</span>
        </div>
      )}

      {manquant > 0 && (
        <p className={styles.shippingAlert}>
          Plus que <strong>{formatPrix(manquant)}</strong> pour la livraison gratuite
        </p>
      )}
      {sousTotal > 0 && manquant === 0 && (
        <p className={styles.shippingOk}>✓ Livraison gratuite appliquée</p>
      )}

      {afficherPromo && <PromoCodeForm />}

      <div className={`${styles.row} ${styles.totalRow}`}>
        <span>Total TTC</span>
        <Price centimes={total} size="lg" />
      </div>

      {afficherBouton && (
        <Link to="/commande" style={{ textDecoration: "none" }}>
          <Button fullWidth size="lg" disabled={sousTotal === 0}>
            Passer la commande
          </Button>
        </Link>
      )}

      <p className={styles.note}>
        Livraison gratuite dès 500,00 MAD, sinon 35,00 MAD.
      </p>
    </aside>
  );
}
