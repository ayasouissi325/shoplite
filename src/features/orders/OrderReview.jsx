import { useSelector } from "react-redux";
import {
  selectItems,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
} from "../cart/cartSelectors";
import { formatPrix } from "../../utils/formatPrix";
import { Button, Price } from "../../components/ui";

export default function OrderReview({
  adresse,
  modePaiement,
  erreur,
  loading,
  onRetour,
  onConfirmer,
}) {
  const items = useSelector(selectItems);
  const sousTotal = useSelector(selectSousTotal);
  const livraison = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const total = useSelector(selectTotal);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <h2>Vérification de votre commande</h2>

      {erreur && (
        <div
          role="alert"
          style={{
            padding: "var(--space-3) var(--space-4)",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--color-alert-light)",
            color: "var(--color-alert)",
            fontWeight: 500,
            fontSize: "var(--font-size-sm)",
          }}
        >
          {erreur}
        </div>
      )}

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h3>Adresse de livraison</h3>
        <p>{adresse.nomComplet}</p>
        <p>{adresse.adresse}</p>
        <p>
          {adresse.codePostal} {adresse.ville}
        </p>
        <p>Tél : {adresse.telephone}</p>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
        }}
      >
        <h3 style={{ marginBottom: "var(--space-2)" }}>Mode de paiement</h3>
        <p>
          {modePaiement === "carte"
            ? "Carte bancaire (simulation validée — aucune donnée conservée)"
            : "Paiement à la livraison (espèces)"}
        </p>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          border: "1px solid var(--color-border-subtle)",
          borderRadius: "var(--radius-md)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)",
        }}
      >
        <h3 style={{ marginBottom: "var(--space-2)" }}>Articles ({items.length})</h3>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "var(--font-size-sm)",
            }}
          >
            <span>
              {item.titre} × {item.quantite}
            </span>
            <Price centimes={item.prix * item.quantite} size="sm" />
          </div>
        ))}
        <hr style={{ border: "none", borderTop: "1px solid var(--color-border-subtle)", width: "100%" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--font-size-sm)" }}>
          <span>Sous-total</span>
          <span>{formatPrix(sousTotal)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--font-size-sm)" }}>
          <span>Livraison</span>
          <span>{livraison === 0 ? "Gratuite" : formatPrix(livraison)}</span>
        </div>
        {remise > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "var(--font-size-sm)",
              color: "var(--color-success)",
            }}
          >
            <span>Remise</span>
            <span>−{formatPrix(remise)}</span>
          </div>
        )}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 700,
            paddingTop: "var(--space-2)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <span>Total TTC</span>
          <Price centimes={total} size="lg" />
        </div>
      </section>

      <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-3)" }}>
        <Button variant="secondary" onClick={onRetour} disabled={loading}>
          ← Retour
        </Button>
        <Button size="lg" loading={loading} onClick={onConfirmer}>
          Confirmer la commande
        </Button>
      </div>
    </div>
  );
}
