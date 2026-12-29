import { useDispatch, useSelector } from "react-redux";
import { selectNombreArticles } from "../../features/cart/cartSelectors";
import { ouvrirPanier } from "../../features/ui/uiSlice";
import styles from "./Layout.module.css";

export default function CartIcon() {
  const dispatch = useDispatch();
  const nb = useSelector(selectNombreArticles);
  const label = nb > 99 ? "99+" : String(nb);

  return (
    <button
      type="button"
      className={styles.iconBtn}
      onClick={() => dispatch(ouvrirPanier())}
      aria-label={`Ouvrir le panier (${nb} article${nb > 1 ? "s" : ""})`}
    >
      <span aria-hidden="true">🛒</span>
      {nb > 0 && (
        <span className={styles.cartBadge} aria-hidden="true">
          {label}
        </span>
      )}
    </button>
  );
}
