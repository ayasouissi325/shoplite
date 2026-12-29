import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { verifierCodePromo, retirerPromo } from "./cartSlice";
import { selectPromo, selectPromoStatut, selectPromoErreur } from "./cartSelectors";
import { Button, Input } from "../../components/ui";
import styles from "./Cart.module.css";

export default function PromoCodeForm() {
  const dispatch = useDispatch();
  const promo = useSelector(selectPromo);
  const statut = useSelector(selectPromoStatut);
  const erreur = useSelector(selectPromoErreur);
  const [code, setCode] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    dispatch(verifierCodePromo(code));
  }

  if (promo) {
    return (
      <div className={styles.promoApplied}>
        <span>
          Code {promo.code} (−{promo.pourcentage} %) appliqué
        </span>
        <button
          type="button"
          className={styles.promoRemove}
          onClick={() => {
            dispatch(retirerPromo());
            setCode("");
          }}
        >
          Retirer
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.promoForm} noValidate>
      <div style={{ flex: 1 }}>
        <Input
          name="promo"
          placeholder="Code promo (ex: ETUDIANT10)"
          aria-label="Code promo"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          error={erreur}
        />
      </div>
      <Button
        type="submit"
        variant="secondary"
        loading={statut === "loading"}
      >
        Appliquer
      </Button>
    </form>
  );
}
