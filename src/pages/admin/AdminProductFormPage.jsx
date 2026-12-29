import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  creerProduit,
  fetchProduitParId,
  modifierProduit,
} from "../../features/products/productsSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import AdminNav from "../../features/admin/AdminNav";
import ProductForm from "../../features/admin/ProductForm";
import { ErrorMessage, Spinner } from "../../components/ui";
import { useDocumentTitle } from "../../utils/useDocumentTitle";

export default function AdminProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  useDocumentTitle(isEdit ? "Admin — Modifier produit" : "Admin — Nouveau produit");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories, tousProduits, produitCourant, detailStatut, detailErreur } =
    useSelector((state) => state.products);
  const [saving, setSaving] = useState(false);

  const localProduct = isEdit
    ? tousProduits.find((p) => String(p.id) === String(id)) ??
      (String(produitCourant?.id) === String(id) ? produitCourant : null)
    : null;

  useEffect(() => {
    if (isEdit && !localProduct) {
      dispatch(fetchProduitParId(id));
    }
  }, [dispatch, isEdit, id, localProduct]);

  async function handleSubmit(data) {
    setSaving(true);
    const result = isEdit
      ? await dispatch(modifierProduit({ id, changes: data }))
      : await dispatch(creerProduit(data));
    setSaving(false);

    const ok = isEdit
      ? modifierProduit.fulfilled.match(result)
      : creerProduit.fulfilled.match(result);

    if (ok) {
      dispatch(
        afficherToast({
          type: "succes",
          message: isEdit ? "Produit modifié avec succès." : "Produit créé avec succès.",
        })
      );
      navigate("/admin/produits");
    } else {
      dispatch(
        afficherToast({
          type: "erreur",
          message: result.payload ?? "Enregistrement impossible.",
        })
      );
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-3)" }}>
        {isEdit ? "Modifier le produit" : "Nouveau produit"}
      </h1>
      <AdminNav />

      {isEdit && !localProduct && detailStatut === "loading" ? (
        <Spinner centered taille="lg" />
      ) : isEdit && !localProduct && detailStatut === "failed" ? (
        <ErrorMessage
          message={detailErreur}
          onRetry={() => dispatch(fetchProduitParId(id))}
        />
      ) : (
        <ProductForm
          initial={localProduct}
          categories={categories}
          loading={saving}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/admin/produits")}
        />
      )}
    </div>
  );
}
