import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchHomeProduits } from "../features/products/productsSlice";
import ProductGrid from "../features/products/ProductGrid";
import { Button, ErrorMessage } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

const CAT_ICONS = {
  1: "👜",
  2: "🏺",
  3: "🧶",
  4: "🧴",
};

export default function HomePage() {
  useDocumentTitle("Accueil");
  const dispatch = useDispatch();
  const { categories, mieuxNotes, nouveautes, homeStatut, homeErreur } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchHomeProduits());
  }, [dispatch]);

  return (
    <div>
      <section className={styles.hero}>
        <h1>L’artisanat marocain, directement des coopératives</h1>
        <p>
          Découvrez notre sélection de maroquinerie, céramique peinte à la main,
          textiles berbères et cosmétiques naturels à l’argan.
        </p>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
          <Link to="/produits">
            <Button variant="secondary" size="lg">
              Parcourir le catalogue
            </Button>
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2 style={{ marginBottom: "var(--space-4)" }}>Nos catégories</h2>
        <div className={styles.catGrid}>
          {categories.map((cat) => (
            <Link key={cat.id} to={`/produits?cat=${cat.id}`} className={styles.catCard}>
              <span style={{ fontSize: "2rem" }} aria-hidden="true">
                {CAT_ICONS[cat.id] ?? "🛍️"}
              </span>
              <span>{cat.nom}</span>
            </Link>
          ))}
        </div>
      </section>

      {homeStatut === "failed" ? (
        <ErrorMessage
          message={homeErreur}
          onRetry={() => dispatch(fetchHomeProduits())}
        />
      ) : (
        <>
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Les mieux notés</h2>
              <Link to="/produits?tri=note">Voir tout →</Link>
            </div>
            <ProductGrid
              produits={mieuxNotes}
              chargement={homeStatut === "loading"}
              skeletonCount={8}
            />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Nouveautés</h2>
              <Link to="/produits?tri=nouveautes">Voir tout →</Link>
            </div>
            <ProductGrid
              produits={nouveautes}
              chargement={homeStatut === "loading"}
              skeletonCount={4}
            />
          </section>
        </>
      )}
    </div>
  );
}
