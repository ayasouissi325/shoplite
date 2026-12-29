import { createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";
import { requete } from "../../app/api";
import { ajusterStockPanier, viderPanier } from "../cart/cartSlice";
import {
  selectItems,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
} from "../cart/cartSelectors";
import { majStockLocal } from "../products/productsSlice";

export const passerCommande = createAsyncThunk(
  "orders/passerCommande",
  async ({ adresse, modePaiement }, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    const user = state.auth.user;
    const items = selectItems(state);

    if (!user) return rejectWithValue("Vous devez être connecté pour commander.");
    if (items.length === 0) return rejectWithValue("Votre panier est vide.");

    try {
      // 1. Revérifier le stock serveur pour chaque article
      const verifications = await Promise.all(
        items.map(async (item) => {
          const { donnees: produitServeur } = await requete(`/products/${item.id}`);
          return { item, produitServeur };
        })
      );

      const insuffisants = verifications.filter(
        ({ item, produitServeur }) => produitServeur.stock < item.quantite
      );

      if (insuffisants.length > 0) {
        const ajustements = verifications.map(({ produitServeur }) => ({
          id: produitServeur.id,
          stock: produitServeur.stock,
        }));
        dispatch(ajusterStockPanier(ajustements));
        dispatch(majStockLocal(ajustements));

        const details = insuffisants
          .map(({ item, produitServeur }) =>
            produitServeur.stock === 0
              ? `${item.titre} est en rupture de stock`
              : `${item.titre} (plus que ${produitServeur.stock} disponible(s))`
          )
          .join(", ");
        return rejectWithValue(
          `Stock insuffisant : ${details}. Votre panier a été ajusté.`
        );
      }

      // 2. Créer la commande avec copie du titre et prix au moment de l'achat
      const sousTotal = selectSousTotal(state);
      const livraison = selectLivraison(state);
      const remise = selectRemise(state);
      const total = selectTotal(state);

      const nouvelleCommande = {
        userId: user.id,
        clientNom: user.nom,
        clientEmail: user.email,
        items: items.map((item) => ({
          productId: item.id,
          titre: item.titre,
          prix: item.prix,
          quantite: item.quantite,
        })),
        adresse: {
          nomComplet: adresse.nomComplet.trim(),
          adresse: adresse.adresse.trim(),
          ville: adresse.ville,
          codePostal: adresse.codePostal.trim(),
          telephone: adresse.telephone.trim(),
        },
        modePaiement, // "livraison" | "carte" (aucune donnée bancaire stockée)
        sousTotal,
        livraison,
        remise,
        total,
        codePromo: state.cart.promo?.code ?? null,
        statut: "en_attente",
        creeLe: new Date().toISOString(),
      };

      const { donnees: commandeCreee } = await requete("/orders", {
        method: "POST",
        body: JSON.stringify(nouvelleCommande),
      });

      // 3. Diminuer le stock de chaque produit
      const nouveauxStocks = [];
      await Promise.all(
        verifications.map(async ({ item, produitServeur }) => {
          const stock = Math.max(0, produitServeur.stock - item.quantite);
          await requete(`/products/${item.id}`, {
            method: "PATCH",
            body: JSON.stringify({ stock }),
          });
          nouveauxStocks.push({ id: item.id, stock });
        })
      );

      dispatch(majStockLocal(nouveauxStocks));
      dispatch(viderPanier());
      return commandeCreee;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchCommandesClient = createAsyncThunk(
  "orders/fetchCommandesClient",
  async (userId, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(
        `/orders?userId=${encodeURIComponent(userId)}&_sort=creeLe&_order=desc`
      );
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchToutesCommandes = createAsyncThunk(
  "orders/fetchToutesCommandes",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/orders?_sort=creeLe&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchCommandeParId = createAsyncThunk(
  "orders/fetchCommandeParId",
  async (id, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/orders/${id}`);
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const changerStatutCommande = createAsyncThunk(
  "orders/changerStatutCommande",
  async ({ id, statut }, { getState, dispatch, rejectWithValue }) => {
    try {
      const ancienne = getState().orders.items.find((o) => Number(o.id) === Number(id));
      const { donnees: miseAJour } = await requete(`/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ statut }),
      });

      // Annuler une commande remet les produits en stock
      if (ancienne && ancienne.statut !== "annulee" && statut === "annulee") {
        const ajustements = [];
        await Promise.all(
          (ancienne.items ?? []).map(async (item) => {
            try {
              const { donnees: produit } = await requete(`/products/${item.productId}`);
              const stock = produit.stock + item.quantite;
              await requete(`/products/${item.productId}`, {
                method: "PATCH",
                body: JSON.stringify({ stock }),
              });
              ajustements.push({ id: produit.id, stock });
            } catch {
              // Le produit a peut-être été supprimé entre-temps
            }
          })
        );
        if (ajustements.length > 0) {
          dispatch(majStockLocal(ajustements));
        }
      }

      return miseAJour;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  items: [],
  commandeCourante: null,
  statut: "idle",
  erreur: null,
  submitStatut: "idle",
  submitErreur: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderError(state) {
      state.submitErreur = null;
      state.erreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(passerCommande.pending, (state) => {
        state.submitStatut = "loading";
        state.submitErreur = null;
      })
      .addCase(passerCommande.fulfilled, (state, action) => {
        state.submitStatut = "succeeded";
        state.commandeCourante = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(passerCommande.rejected, (state, action) => {
        state.submitStatut = "failed";
        state.submitErreur = action.payload ?? action.error.message;
      })
      .addCase(fetchCommandesClient.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandesClient.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCommandesClient.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(fetchToutesCommandes.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchToutesCommandes.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchToutesCommandes.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(fetchCommandeParId.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchCommandeParId.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.commandeCourante = action.payload;
      })
      .addCase(fetchCommandeParId.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(changerStatutCommande.fulfilled, (state, action) => {
        const idx = state.items.findIndex(
          (o) => Number(o.id) === Number(action.payload.id)
        );
        if (idx !== -1) state.items[idx] = action.payload;
        if (
          state.commandeCourante &&
          Number(state.commandeCourante.id) === Number(action.payload.id)
        ) {
          state.commandeCourante = action.payload;
        }
      });
  },
});

export const { clearOrderError } = ordersSlice.actions;

// Sélecteurs d'agrégation pour le tableau de bord admin
export const selectOrders = (state) => state.orders.items;
export const selectTousProduits = (state) => state.products.tousProduits;

export const selectAdminStats = createSelector(
  [selectOrders, selectTousProduits],
  (orders, products) => {
    const actives = orders.filter((o) => o.statut !== "annulee");
    const chiffreAffaires = actives.reduce((sum, o) => sum + (o.total ?? 0), 0);
    const nbCommandes = orders.length;
    const panierMoyen =
      actives.length > 0 ? Math.round(chiffreAffaires / actives.length) : 0;
    const produitsEnRupture = products.filter((p) => p.stock === 0).length;

    return { chiffreAffaires, nbCommandes, panierMoyen, produitsEnRupture };
  }
);

export default ordersSlice.reducer;
