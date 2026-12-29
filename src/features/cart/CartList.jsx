import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectItems } from "./cartSelectors";
import CartItem from "./CartItem";
import { Button, EmptyState } from "../../components/ui";
import styles from "./Cart.module.css";

export default function CartList() {
  const items = useSelector(selectItems);

  if (items.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        titre="Votre panier est vide"
        message="Découvrez nos créations artisanales et remplissez votre panier."
        action={
          <Link to="/produits">
            <Button>Découvrir nos produits</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className={styles.list}>
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
