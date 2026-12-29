import { Link } from "react-router-dom";
import styles from "./Layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerCol}>
            <h3>ShopLite</h3>
            <p>
              Boutique solidaire d’artisans marocains : maroquinerie, céramique,
              textile et cosmétiques naturels faits main.
            </p>
          </div>
          <div className={styles.footerCol}>
            <h3>Boutique</h3>
            <ul>
              <li>
                <Link to="/produits">Tout le catalogue</Link>
              </li>
              <li>
                <Link to="/produits?cat=1">Maroquinerie</Link>
              </li>
              <li>
                <Link to="/produits?cat=2">Céramique</Link>
              </li>
              <li>
                <Link to="/produits?cat=3">Textile</Link>
              </li>
              <li>
                <Link to="/produits?cat=4">Cosmétiques</Link>
              </li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h3>Service client</h3>
            <ul>
              <li>
                <Link to="/panier">Mon panier</Link>
              </li>
              <li>
                <Link to="/favoris">Mes favoris</Link>
              </li>
              <li>
                <Link to="/compte/commandes">Suivi de commande</Link>
              </li>
              <li>
                <Link to="/dev/ui">UI Kit (/dev/ui)</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 ShopLite — Coopérative artisanale (TP React & Redux Toolkit).</span>
          <span>Livraison gratuite dès 500,00 MAD · Code promo démo : ETUDIANT10</span>
        </div>
      </div>
    </footer>
  );
}
