import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectNombreArticles } from "../features/cart/cartSelectors";
import CartList from "../features/cart/CartList";
import CartSummary from "../features/cart/CartSummary";
import { Button } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import cartStyles from "../features/cart/Cart.module.css";

export default function CartPage() {
  useDocumentTitle("Panier");
  const nb = useSelector(selectNombreArticles);

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-6)" }}>
        Mon panier ({nb} article{nb > 1 ? "s" : ""})
      </h1>

      <div className={cartStyles.cartLayout}>
        <div>
          <CartList />
          {nb > 0 && (
            <div style={{ marginTop: "var(--space-5)" }}>
              <Link to="/produits">
                <Button variant="secondary">← Continuer mes achats</Button>
              </Link>
            </div>
          )}
        </div>

        <CartSummary />
      </div>
    </div>
  );
}
