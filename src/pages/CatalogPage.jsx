import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduits, PAR_PAGE } from "../features/products/productsSlice";
import { ouvrirFiltres, fermerFiltres } from "../features/ui/uiSlice";
import ProductFilters from "../features/products/ProductFilters";
import ProductGrid from "../features/products/ProductGrid";
import SortSelect from "../features/products/SortSelect";
import { Button, EmptyState, ErrorMessage, Pagination } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function CatalogPage() {
  useDocumentTitle("Catalogue");
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items, total, statut, erreur } = useSelector((state) => state.products);
  const filtersDrawerOpen = useSelector((state) => state.ui.filtersDrawerOpen);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const tri = params.get("tri") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") ?? "";
  const page = Math.max(1, Number(params.get("page") ?? 1) || 1);

  useEffect(() => {
    const promesse = dispatch(
      fetchProduits({ q, cat, tri, prixMin, prixMax, noteMin, enStock, page })
    );
    return () => promesse.abort();
  }, [dispatch, q, cat, tri, prixMin, prixMax, noteMin, enStock, page]);

  useEffect(() => {
    if (!filtersDrawerOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") dispatch(fermerFiltres());
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [filtersDrawerOpen, dispatch]);

  function handleSortChange(newTri) {
    const next = new URLSearchParams(params);
    if (newTri) next.set("tri", newTri);
    else next.delete("tri");
    next.set("page", "1");
    setParams(next);
  }

  function handlePageChange(newPage) {
    const next = new URLSearchParams(params);
    next.set("page", String(newPage));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalPages = Math.max(1, Math.ceil(total / PAR_PAGE));

  return (
    <div>
      <nav className={styles.breadcrumb} aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <span aria-hidden="true">/</span>
        <span>Produits{q ? ` — « ${q} »` : ""}</span>
      </nav>

      <div className={styles.catalogLayout}>
        <div className={styles.desktopFilters}>
          <ProductFilters />
        </div>

        <div>
          <div className={styles.catalogToolbar}>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
              <Button
                variant="secondary"
                size="sm"
                className={styles.mobileFiltersBtn}
                onClick={() => dispatch(ouvrirFiltres())}
              >
                Filtres
              </Button>
              <span style={{ fontWeight: 600 }}>
                {statut === "loading" ? "Chargement..." : `${total} produit${total > 1 ? "s" : ""}`}
              </span>
            </div>
            <SortSelect value={tri} onChange={handleSortChange} />
          </div>

          {statut === "failed" ? (
            <ErrorMessage
              message={erreur}
              onRetry={() =>
                dispatch(
                  fetchProduits({ q, cat, tri, prixMin, prixMax, noteMin, enStock, page })
                )
              }
            />
          ) : statut === "succeeded" && items.length === 0 ? (
            <EmptyState
              icon="🔍"
              titre="Aucun produit ne correspond"
              message="Essayez de modifier vos filtres ou votre recherche."
              action={
                <Button onClick={() => setParams({})}>Réinitialiser les filtres</Button>
              }
            />
          ) : (
            <>
              <ProductGrid
                produits={items}
                chargement={statut === "loading" || statut === "idle"}
                skeletonCount={12}
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>

      {filtersDrawerOpen && (
        <div
          className={styles.filterDrawerBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) dispatch(fermerFiltres());
          }}
        >
          <div className={styles.filterDrawer} role="dialog" aria-modal="true" aria-label="Filtres">
            <ProductFilters onClose={() => dispatch(fermerFiltres())} />
          </div>
        </div>
      )}
    </div>
  );
}
