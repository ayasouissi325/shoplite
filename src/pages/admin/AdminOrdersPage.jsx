import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchToutesCommandes } from "../../features/orders/ordersSlice";
import AdminNav from "../../features/admin/AdminNav";
import OrdersTable from "../../features/admin/OrdersTable";
import { ORDER_STATUS_OPTIONS } from "../../features/orders/OrderStatusBadge";
import { EmptyState, ErrorMessage, Select, Spinner } from "../../components/ui";
import { useDocumentTitle } from "../../utils/useDocumentTitle";

const FILTER_OPTIONS = [{ value: "", label: "Tous les statuts" }, ...ORDER_STATUS_OPTIONS];

export default function AdminOrdersPage() {
  useDocumentTitle("Admin — Commandes");
  const dispatch = useDispatch();
  const { items, statut, erreur } = useSelector((state) => state.orders);
  const [filterStatut, setFilterStatut] = useState("");

  useEffect(() => {
    dispatch(fetchToutesCommandes());
  }, [dispatch]);

  const filtered = filterStatut
    ? items.filter((o) => o.statut === filterStatut)
    : items;

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-3)" }}>Gestion des commandes</h1>
      <AdminNav />

      <div style={{ maxWidth: 260, marginBottom: "var(--space-4)" }}>
        <Select
          label="Filtrer par statut"
          name="filterStatut"
          options={FILTER_OPTIONS}
          value={filterStatut}
          onChange={(e) => setFilterStatut(e.target.value)}
        />
      </div>

      {statut === "loading" && items.length === 0 ? (
        <Spinner centered taille="lg" />
      ) : statut === "failed" ? (
        <ErrorMessage
          message={erreur}
          onRetry={() => dispatch(fetchToutesCommandes())}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon="📋"
          titre="Aucune commande"
          message={
            filterStatut
              ? "Aucune commande ne correspond à ce statut."
              : "Les commandes passées par les clients apparaîtront ici."
          }
        />
      ) : (
        <OrdersTable commandes={filtered} />
      )}
    </div>
  );
}
