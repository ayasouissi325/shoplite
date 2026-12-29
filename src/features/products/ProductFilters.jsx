import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Button } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductFilters({ onClose }) {
  const [params, setParams] = useSearchParams();
  const categories = useSelector((state) => state.products.categories);

  const cat = params.get("cat") ?? "";
  const prixMin = params.get("prixMin") ?? "";
  const prixMax = params.get("prixMax") ?? "";
  const noteMin = params.get("noteMin") ?? "";
  const enStock = params.get("enStock") === "1";

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    // Changer un filtre ramène à la page 1 (SL-104)
    next.set("page", "1");
    setParams(next);
  }

  function resetAll() {
    setParams({});
    onClose?.();
  }

  return (
    <aside className={styles.filtersPanel} aria-label="Filtres du catalogue">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Filtres</h2>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fermer les filtres">
            ✕
          </Button>
        )}
      </div>

      <div className={styles.filterGroup}>
        <span className={styles.filterTitle}>Catégorie</span>
        <label className={styles.checkboxLabel}>
          <input
            type="radio"
            name="cat"
            checked={cat === ""}
            onChange={() => updateParam("cat", "")}
          />
          Toutes les catégories
        </label>
        {categories.map((c) => (
          <label key={c.id} className={styles.checkboxLabel}>
            <input
              type="radio"
              name="cat"
              checked={String(cat) === String(c.id)}
              onChange={() => updateParam("cat", String(c.id))}
            />
            {c.nom}
          </label>
        ))}
      </div>

      <div className={styles.filterGroup}>
        <span className={styles.filterTitle}>Prix (MAD)</span>
        <div className={styles.priceInputs}>
          <input
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Prix minimum en dirhams"
            value={prixMin}
            onChange={(e) => updateParam("prixMin", e.target.value)}
            className={styles.numInput}
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Prix maximum en dirhams"
            value={prixMax}
            onChange={(e) => updateParam("prixMax", e.target.value)}
            className={styles.numInput}
          />
        </div>
      </div>

      <div className={styles.filterGroup}>
        <span className={styles.filterTitle}>Note minimale</span>
        {[
          { value: "", label: "Toutes les notes" },
          { value: "4", label: "4 ★ et +" },
          { value: "4.5", label: "4,5 ★ et +" },
        ].map((opt) => (
          <label key={opt.label} className={styles.checkboxLabel}>
            <input
              type="radio"
              name="noteMin"
              checked={noteMin === opt.value}
              onChange={() => updateParam("noteMin", opt.value)}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={enStock}
            onChange={(e) => updateParam("enStock", e.target.checked ? "1" : "")}
          />
          En stock uniquement
        </label>
      </div>

      <Button variant="secondary" fullWidth onClick={resetAll}>
        Réinitialiser
      </Button>
    </aside>
  );
}
