import { NavLink } from "react-router-dom";
import styles from "./Admin.module.css";

function linkClass({ isActive }) {
  return `${styles.adminLink} ${isActive ? styles.adminLinkActive : ""}`;
}

export default function AdminNav() {
  return (
    <nav className={styles.adminNav} aria-label="Navigation administration">
      <NavLink to="/admin" end className={linkClass}>
        Tableau de bord
      </NavLink>
      <NavLink to="/admin/produits" className={linkClass}>
        Produits
      </NavLink>
      <NavLink to="/admin/produits/nouveau" className={linkClass}>
        + Nouveau produit
      </NavLink>
      <NavLink to="/admin/commandes" className={linkClass}>
        Commandes
      </NavLink>
    </nav>
  );
}
