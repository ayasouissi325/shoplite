import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Layout.module.css";

export default function SearchBar() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/produits?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/produits");
    }
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit} role="search">
      <label htmlFor="header-search" className="sr-only">
        Rechercher un produit
      </label>
      <input
        id="header-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher un produit..."
        className={styles.searchInput}
      />
      <button type="submit" className={styles.searchBtn} aria-label="Lancer la recherche">
        🔍
      </button>
    </form>
  );
}
