import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTousProduits } from "../../features/products/productsSlice";
import { fetchToutesCommandes, selectAdminStats } from "../../features/orders/ordersSlice";
import AdminNav from "../../features/admin/AdminNav";
import StatCard from "../../features/admin/StatCard";
import OrdersTable from "../../features/admin/OrdersTable";
import { formatPrix } from "../../utils/formatPrix";
import { Button, Spinner } from "../../components/ui";
import { useDocumentTitle } from "../../utils/useDocumentTitle";
import styles from "../Pages.module.css";

export default function AdminDashboardPage() {
  useDocumentTitle("Admin — Tableau de bord");
  const dispatch = useDispatch();
  const stats = useSelector(selectAdminStats);
  const { items: commandes, statut: ordStatut } = useSelector((state) => state.orders);
  const { adminStatut } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchTousProduits());
    dispatch(fetchToutesCommandes());
  }, [dispatch]);

  const loading = ordStatut === "loading" || adminStatut === "loading";

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-3)" }}>Espace Administration</h1>
      <AdminNav />

      {loading && commandes.length === 0 ? (
        <Spinner centered taille="lg" />
      ) : (
        <>
          <div className={styles.statsGrid}>
            <StatCard
              titre="Chiffre d'affaires"
              valeur={formatPrix(stats.chiffreAffaires)}
              icone="💰"
              description="Commandes non annulées"
            />
            <StatCard
              titre="Commandes"
              valeur={stats.nbCommandes}
              icone="📦"
              description="Total enregistré"
            />
            <StatCard
              titre="Panier moyen"
              valeur={formatPrix(stats.panierMoyen)}
              icone="🧺"
              description="Par commande active"
            />
            <StatCard
              titre="Produits en rupture"
              valeur={stats.produitsEnRupture}
              icone="⚠️"
              description="Stock égal à 0"
            />
          </div>

          <section>
            <div className={styles.sectionHeader}>
              <h2>Dernières commandes</h2>
              <Link to="/admin/commandes">
                <Button variant="secondary" size="sm">
                  Voir toutes →
                </Button>
              </Link>
            </div>
            {commandes.length === 0 ? (
              <p style={{ color: "var(--color-text-secondary)" }}>
                Aucune commande enregistrée pour le moment.
              </p>
            ) : (
              <OrdersTable commandes={commandes.slice(0, 5)} />
            )}
          </section>
        </>
      )}
    </div>
  );
}
