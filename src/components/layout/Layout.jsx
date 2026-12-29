import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../features/products/productsSlice";
import Header from "./Header";
import Footer from "./Footer";
import ToastContainer from "../../features/ui/ToastContainer";
import CartDrawer from "../../features/cart/CartDrawer";
import styles from "./Layout.module.css";

export default function Layout() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const categoriesStatut = useSelector((state) => state.products.categoriesStatut);

  // Remonter en haut à chaque changement de page (SL-101)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Charger les catégories une fois pour toute l'application
  useEffect(() => {
    if (categoriesStatut === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, categoriesStatut]);

  return (
    <div className={styles.layout}>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" className={styles.main}>
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
