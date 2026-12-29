import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTousProduits, supprimerProduit } from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import AdminNav from "../../features/admin/AdminNav";
import ProductTable from "../../features/admin/ProductTable";
import { Button, ConfirmDialog, ErrorMessage, Spinner } from "../../components/ui";
import { useDocumentTitle } from "../../utils/useDocumentTitle";

export default function AdminProductsPage() {
  useDocumentTitle("Admin — Produits");
  const dispatch = useDispatch();
  const { tousProduits, categories, adminStatut, adminErreur } = useSelector(
    (state) => state.products
  );
  const [aSupprimer, setASupprimer] = useState(null);

  useEffect(() => {
    dispatch(fetchTousProduits());
  }, [dispatch]);

  async function handleConfirmDelete() {
    if (!aSupprimer) return;
    const result = await dispatch(supprimerProduit(aSupprimer.id));
    if (supprimerProduit.fulfilled.match(result)) {
      dispatch(
        afficherToast({
          type: "succes",
          message: `« ${aSupprimer.titre} » supprimé.`,
        })
      );
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: result.payload ?? "Suppression impossible.",
        })
      );
    }
    setASupprimer(null);
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
        <h1>Gestion des produits</h1>
        <Link to="/admin/produits/nouveau">
          <Button>+ Nouveau produit</Button>
        </Link>
      </div>
      <AdminNav />

      {adminStatut === "loading" && tousProduits.length === 0 ? (
        <Spinner centered taille="lg" />
      ) : adminStatut === "failed" ? (
        <ErrorMessage
          message={adminErreur}
          onRetry={() => dispatch(fetchTousProduits())}
        />
      ) : (
        <ProductTable
          produits={tousProduits}
          categories={categories}
          onSupprimer={setASupprimer}
        />
      )}

      <ConfirmDialog
        ouverte={Boolean(aSupprimer)}
        titre="Supprimer le produit"
        message={`Voulez-vous vraiment supprimer « ${aSupprimer?.titre ?? ""} » ? Cette action est irréversible.`}
        labelConfirmer="Supprimer"
        onConfirmer={handleConfirmDelete}
        onAnnuler={() => setASupprimer(null)}
      />
    </div>
  );
}
