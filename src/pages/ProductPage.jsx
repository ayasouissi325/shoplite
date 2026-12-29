import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduitParId } from "../features/products/productsSlice";
import ProductGallery from "../features/products/ProductGallery";
import ProductInfo from "../features/products/ProductInfo";
import RelatedProducts from "../features/products/RelatedProducts";
import { Button, EmptyState, ErrorMessage, Spinner } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { produitCourant, similaires, detailStatut, detailErreur, categories } =
    useSelector((state) => state.products);

  useDocumentTitle(produitCourant?.titre ?? "Produit");

  useEffect(() => {
    const promesse = dispatch(fetchProduitParId(id));
    return () => promesse.abort();
  }, [dispatch, id]);

  if (detailStatut === "loading" || detailStatut === "idle") {
    return <Spinner centered taille="lg" label="Chargement du produit..." />;
  }

  if (detailStatut === "failed") {
    const isNotFound = String(detailErreur).includes("404");
    if (isNotFound) {
      return (
        <EmptyState
          icon="🧭"
          titre="Produit introuvable"
          message="Ce produit n'existe pas ou a été retiré de la boutique."
          action={
            <Link to="/produits">
              <Button>Retour au catalogue</Button>
            </Link>
          }
        />
      );
    }
    return (
      <ErrorMessage
        message={detailErreur}
        onRetry={() => dispatch(fetchProduitParId(id))}
      />
    );
  }

  if (!produitCourant) {
    return null;
  }

  const categorie = categories.find(
    (c) => Number(c.id) === Number(produitCourant.categoryId)
  );

  return (
    <div>
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true">/</span>
        {categorie && (
          <>
            <Link to={`/produits?cat=${categorie.id}`}>{categorie.nom}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span>{produitCourant.titre}</span>
      </nav>

      <div className={styles.detailGrid}>
        <ProductGallery images={produitCourant.images} titre={produitCourant.titre} />
        <ProductInfo produit={produitCourant} />
      </div>

      <RelatedProducts produits={similaires} />
    </div>
  );
}
