import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCommandeParId } from "../features/orders/ordersSlice";
import OrderStatusBadge from "../features/orders/OrderStatusBadge";
import { formatDate, formatPrix } from "../utils/formatPrix";
import { Button, ErrorMessage, Price, Spinner } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function OrderConfirmationPage() {
  const { id } = useParams();
  useDocumentTitle(`Confirmation #${id}`);
  const dispatch = useDispatch();
  const { commandeCourante, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!commandeCourante || String(commandeCourante.id) !== String(id)) {
      dispatch(fetchCommandeParId(id));
    }
  }, [dispatch, id, commandeCourante]);

  if (statut === "loading" && !commandeCourante) {
    return <Spinner centered taille="lg" />;
  }

  if (statut === "failed" && !commandeCourante) {
    return <ErrorMessage message={erreur} onRetry={() => dispatch(fetchCommandeParId(id))} />;
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <div
        className={styles.cardBox}
        style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "var(--space-3)", alignItems: "center" }}
      >
        <span style={{ fontSize: "3rem" }} aria-hidden="true">✅</span>
        <h1>Merci pour votre commande !</h1>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Votre commande <strong>#{id}</strong> a bien été enregistrée.
        </p>
        {commandeCourante && <OrderStatusBadge statut={commandeCourante.statut} />}
      </div>

      {commandeCourante && (
        <div className={styles.cardBox} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          <h2>Résumé</h2>
          <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
            Passée le {formatDate(commandeCourante.creeLe, true)}
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "var(--space-2)" }}>
            {(commandeCourante.items ?? []).map((item, idx) => (
              <li key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--font-size-sm)" }}>
                <span>
                  {item.titre} × {item.quantite}
                </span>
                <span>{formatPrix(item.prix * item.quantite)}</span>
              </li>
            ))}
          </ul>
          <hr style={{ border: "none", borderTop: "1px solid var(--color-border-subtle)", width: "100%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>Total payé / à payer</span>
            <Price centimes={commandeCourante.total} size="lg" />
          </div>
          {commandeCourante.adresse && (
            <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
              Livraison à : {commandeCourante.adresse.nomComplet}, {commandeCourante.adresse.adresse},{" "}
              {commandeCourante.adresse.codePostal} {commandeCourante.adresse.ville}
            </p>
          )}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "center", gap: "var(--space-3)", flexWrap: "wrap" }}>
        <Link to="/compte/commandes">
          <Button variant="secondary">Voir mes commandes</Button>
        </Link>
        <Link to="/produits">
          <Button>Continuer mes achats</Button>
        </Link>
      </div>
    </div>
  );
}
