import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import UserMenu from "./UserMenu";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
  return `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const favorisCount = useSelector((state) => state.favorites.items.length);
  const user = useSelector((state) => state.auth.user);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            ShopLite
          </Link>

          <div className={styles.searchWrap}>
            <SearchBar />
          </div>

          <nav className={styles.nav} aria-label="Navigation principale">
            <NavLink to="/" end className={navClass}>
              Accueil
            </NavLink>
            <NavLink to="/produits" className={navClass}>
              Catalogue
            </NavLink>
            <NavLink to="/favoris" className={navClass}>
              Favoris{favorisCount > 0 ? ` (${favorisCount})` : ""}
            </NavLink>
            {user?.role === "admin" && (
              <NavLink to="/admin" className={navClass}>
                Admin
              </NavLink>
            )}
          </nav>

          <div className={styles.actions}>
            <UserMenu />
            <CartIcon />
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.burgerBtn}`}
              aria-expanded={menuOpen}
              aria-label="Menu mobile"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        <div className={styles.mobileSearch}>
          <SearchBar />
        </div>

        {menuOpen && (
          <nav className={styles.mobileNav} aria-label="Menu mobile">
            <NavLink to="/" end className={navClass} onClick={() => setMenuOpen(false)}>
              Accueil
            </NavLink>
            <NavLink to="/produits" className={navClass} onClick={() => setMenuOpen(false)}>
              Catalogue
            </NavLink>
            <NavLink to="/favoris" className={navClass} onClick={() => setMenuOpen(false)}>
              Favoris{favorisCount > 0 ? ` (${favorisCount})` : ""}
            </NavLink>
            <NavLink to="/panier" className={navClass} onClick={() => setMenuOpen(false)}>
              Panier
            </NavLink>
            {user?.role === "admin" && (
              <NavLink to="/admin" className={navClass} onClick={() => setMenuOpen(false)}>
                Administration
              </NavLink>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
