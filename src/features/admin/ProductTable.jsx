import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button, Input, Price } from "../../components/ui";
import styles from "./Admin.module.css";

export default function ProductTable({ produits = [], categories = [], onSupprimer }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [sortDir, setSortDir] = useState("desc");

  const catMap = useMemo(() => {
    return new Map(categories.map((c) => [Number(c.id), c.nom]));
  }, [categories]);

  function toggleSort(col) {
    if (sortBy === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(col);
      setSortDir("asc");
    }
  }

  function arrow(col) {
    if (sortBy !== col) return "↕";
    return sortDir === "asc" ? "↑" : "↓";
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? produits.filter(
          (p) =>
            p.titre.toLowerCase().includes(q) ||
            (catMap.get(Number(p.categoryId)) ?? "").toLowerCase().includes(q)
        )
      : [...produits];

    list.sort((a, b) => {
      let va = a[sortBy];
      let vb = b[sortBy];
      if (typeof va === "string") {
        va = va.toLowerCase();
        vb = String(vb ?? "").toLowerCase();
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [produits, search, sortBy, sortDir, catMap]);

  return (
    <div>
      <div className={styles.toolbar}>
        <div style={{ width: "min(340px, 100%)" }}>
          <Input
            name="searchAdmin"
            placeholder="Rechercher un produit ou une catégorie..."
            aria-label="Rechercher un produit"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
          {filtered.length} produit{filtered.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => toggleSort("titre")}>
                  Titre {arrow("titre")}
                </button>
              </th>
              <th>Catégorie</th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => toggleSort("prix")}>
                  Prix {arrow("prix")}
                </button>
              </th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => toggleSort("stock")}>
                  Stock {arrow("stock")}
                </button>
              </th>
              <th>
                <button type="button" className={styles.sortBtn} onClick={() => toggleSort("note")}>
                  Note {arrow("note")}
                </button>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <img
                    src={p.images?.[0] || `https://picsum.photos/seed/shoplite-${p.id}/100/100`}
                    alt={p.titre}
                    className={styles.thumb}
                  />
                </td>
                <td>
                  <strong>{p.titre}</strong>
                </td>
                <td>{catMap.get(Number(p.categoryId)) ?? "—"}</td>
                <td>
                  <Price centimes={p.prix} size="sm" />
                </td>
                <td className={p.stock < 5 ? styles.lowStock : undefined}>
                  {p.stock === 0 ? "Rupture (0)" : p.stock}
                </td>
                <td>{Number(p.note ?? 0).toFixed(1)}</td>
                <td>
                  <div className={styles.actionsCell}>
                    <Link to={`/admin/produits/${p.id}`}>
                      <Button variant="secondary" size="sm">
                        Modifier
                      </Button>
                    </Link>
                    <Button variant="danger" size="sm" onClick={() => onSupprimer?.(p)}>
                      Supprimer
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
