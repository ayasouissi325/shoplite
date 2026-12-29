import { useDispatch } from "react-redux";
import { changerStatutCommande } from "../orders/ordersSlice";
import { afficherToast } from "../ui/uiSlice";
import OrderStatusBadge, { ORDER_STATUS_OPTIONS } from "../orders/OrderStatusBadge";
import { formatDate } from "../../utils/formatPrix";
import { Price, Select } from "../../components/ui";
import styles from "./Admin.module.css";

export default function OrdersTable({ commandes = [] }) {
  const dispatch = useDispatch();

  async function handleStatusChange(commande, newStatut) {
    if (commande.statut === newStatut) return;
    const result = await dispatch(
      changerStatutCommande({ id: commande.id, statut: newStatut })
    );
    if (changerStatutCommande.fulfilled.match(result)) {
      dispatch(
        afficherToast({
          type: "succes",
          message:
            newStatut === "annulee"
              ? `Commande #${commande.id} annulée et stock restauré.`
              : `Statut de la commande #${commande.id} mis à jour.`,
        })
      );
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: result.payload ?? "Impossible de modifier le statut.",
        })
      );
    }
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Client</th>
            <th>Articles</th>
            <th>Total</th>
            <th>Statut</th>
            <th>Modifier</th>
          </tr>
        </thead>
        <tbody>
          {commandes.map((cmd) => (
            <tr key={cmd.id}>
              <td>
                <strong>#{cmd.id}</strong>
              </td>
              <td>{formatDate(cmd.creeLe, true)}</td>
              <td>
                <div>{cmd.clientNom ?? cmd.adresse?.nomComplet ?? "Client"}</div>
                <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
                  {cmd.clientEmail ?? cmd.adresse?.ville ?? ""}
                </div>
              </td>
              <td>{(cmd.items ?? []).reduce((n, i) => n + i.quantite, 0)}</td>
              <td>
                <Price centimes={cmd.total} size="sm" />
              </td>
              <td>
                <OrderStatusBadge statut={cmd.statut} />
              </td>
              <td style={{ minWidth: 160 }}>
                <Select
                  name={`statut-${cmd.id}`}
                  aria-label={`Statut de la commande ${cmd.id}`}
                  options={ORDER_STATUS_OPTIONS}
                  value={cmd.statut}
                  onChange={(e) => handleStatusChange(cmd, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
