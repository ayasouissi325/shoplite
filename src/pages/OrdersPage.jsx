import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCommandesClient } from "../features/orders/ordersSlice";
import OrderCard from "../features/orders/OrderCard";
import { Button, EmptyState, ErrorMessage, Spinner } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";

export default function OrdersPage() {
  useDocumentTitle("Mes commandes");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { items, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCommandesClient(user.id));
    }
  }, [dispatch, user?.id]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <h1>Mes commandes</h1>
        <Link to="/compte">
          <Button variant="secondary" size="sm">
            ← Mon compte
          </Button>
        </Link>
      </div>

      {statut === "loading" ? (
        <Spinner centered taille="lg" />
      ) : statut === "failed" ? (
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchCommandesClient(user.id))}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon="📬"
          titre="Aucune commande pour le moment"
          message="Vos prochaines commandes apparaîtront ici."
          action={
            <Link to="/produits">
              <Button>Découvrir le catalogue</Button>
            </Link>
          }
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {items.map((cmd) => (
            <OrderCard key={cmd.id} commande={cmd} />
          ))}
        </div>
      )}
    </div>
  );
}
