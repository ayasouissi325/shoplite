import { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterAuPanier } from "../cart/cartSlice";
import { afficherToast } from "../ui/uiSlice";
import { requete } from "../../app/api";
import { formatDate, formatPrix } from "../../utils/formatPrix";
import { Button, Price } from "../../components/ui";
import OrderStatusBadge from "./OrderStatusBadge";

export default function OrderCard({ commande }) {
  const [expanded, setExpanded] = useState(false);
  const [reordering, setReordering] = useState(false);
  const dispatch = useDispatch();

  async function handleReorder() {
    setReordering(true);
    let addedCount = 0;
    try {
      await Promise.all(
        (commande.items ?? []).map(async (item) => {
          try {
            const { donnees: produit } = await requete(`/products/${item.productId}`);
            if (produit && produit.stock > 0) {
              dispatch(ajouterAuPanier({ produit, quantite: item.quantite }));
              addedCount += 1;
            }
          } catch {
            // Produit supprimé
          }
        })
      );
      dispatch(
        afficherToast({
          type: addedCount > 0 ? "succes" : "info",
          message:
            addedCount > 0
              ? `${addedCount} article(s) en stock ajouté(s) au panier.`
              : "Aucun article de cette commande n'est actuellement en stock.",
        })
      );
    } finally {
      setReordering(false);
    }
  }

  return (
    <article
      style={{
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-md)",
        backgroundColor: "var(--color-bg)",
        overflow: "hidden",
      }}
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        style={{
          width: "100%",
          padding: "var(--space-4)",
          border: "none",
          background: "transparent",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-3)",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div>
          <strong>Commande #{commande.id}</strong>
          <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
            {formatDate(commande.creeLe, true)}
          </div>
        </div>
        <OrderStatusBadge statut={commande.statut} />
        <Price centimes={commande.total} size="md" />
        <span style={{ fontSize: "var(--font-size-sm)", color: "var(--color-primary)" }}>
          {expanded ? "Masquer ▲" : "Détail ▼"}
        </span>
      </button>

      {expanded && (
        <div
          style={{
            padding: "var(--space-4)",
            borderTop: "1px solid var(--color-border-subtle)",
            backgroundColor: "var(--color-surface)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-3)",
          }}
        >
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)" }}>
            {(commande.items ?? []).map((item, idx) => (
              <li
                key={`${item.productId}-${idx}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "var(--font-size-sm)",
                }}
              >
                <span>
                  {item.titre} × {item.quantite}
                </span>
                <span>{formatPrix(item.prix * item.quantite)}</span>
              </li>
            ))}
          </ul>

          {commande.adresse && (
            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
              Livraison : {commande.adresse.nomComplet}, {commande.adresse.adresse},{" "}
              {commande.adresse.codePostal} {commande.adresse.ville} ({commande.adresse.telephone})
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-2)" }}>
            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
              Sous-total : {formatPrix(commande.sousTotal)} · Livraison :{" "}
              {commande.livraison === 0 ? "Gratuite" : formatPrix(commande.livraison)}
              {commande.remise > 0 && ` · Remise : −${formatPrix(commande.remise)}`}
            </div>
            <Button variant="secondary" size="sm" loading={reordering} onClick={handleReorder}>
              Commander à nouveau
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}
