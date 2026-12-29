import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import productsReducer from "../features/products/productsSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import uiReducer from "../features/ui/uiSlice";

const CLE = "shoplite";

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return undefined;
    const parsed = JSON.parse(brut);
    if (!parsed || typeof parsed !== "object") return undefined;

    const preloaded = {};
    if (parsed.cart && Array.isArray(parsed.cart.items)) {
      preloaded.cart = {
        items: parsed.cart.items,
        promo: parsed.cart.promo ?? null,
        promoStatut: "idle",
        promoErreur: null,
      };
    }
    if (parsed.auth && parsed.auth.user && typeof parsed.auth.user === "object") {
      // Garantir qu'aucun mot de passe ne soit jamais restauré
      const { id, nom, email, role } = parsed.auth.user;
      preloaded.auth = {
        user: id ? { id, nom, email, role } : null,
        statut: "idle",
        erreur: null,
      };
    }
    if (parsed.favorites && Array.isArray(parsed.favorites.items)) {
      preloaded.favorites = {
        items: parsed.favorites.items,
      };
    }
    return Object.keys(preloaded).length > 0 ? preloaded : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    auth: authReducer,
    orders: ordersReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
  },
  preloadedState: chargerEtat(),
});

let precedent;
store.subscribe(() => {
  const { cart, auth, favorites } = store.getState();
  if (
    cart === precedent?.cart &&
    auth.user === precedent?.authUser &&
    favorites === precedent?.favorites
  ) {
    return;
  }
  precedent = { cart, authUser: auth.user, favorites };
  try {
    const safeUser = auth.user
      ? {
          id: auth.user.id,
          nom: auth.user.nom,
          email: auth.user.email,
          role: auth.user.role,
        }
      : null;
    localStorage.setItem(
      CLE,
      JSON.stringify({
        cart: { items: cart.items, promo: cart.promo },
        auth: { user: safeUser },
        favorites: { items: favorites.items },
      })
    );
  } catch {
    // Quota localStorage dépassé ou indisponible
  }
});
