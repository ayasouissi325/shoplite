import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const initialState = {
  items: [],
  promo: null,
  promoStatut: "idle",
  promoErreur: null,
};

export const verifierCodePromo = createAsyncThunk(
  "cart/verifierCodePromo",
  async (rawCode, { rejectWithValue }) => {
    const code = String(rawCode ?? "").trim().toUpperCase();
    if (!code) {
      return rejectWithValue("Veuillez saisir un code promo.");
    }
    try {
      const { donnees } = await requete(
        `/promos?code=${encodeURIComponent(code)}&actif=true`
      );
      if (!Array.isArray(donnees) || donnees.length === 0) {
        return rejectWithValue("Code promo invalide ou expiré.");
      }
      return donnees[0];
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    ajouterAuPanier(state, action) {
      const { produit, quantite = 1 } = action.payload;
      if (!produit || produit.stock <= 0 || quantite <= 0) return;

      const ligne = state.items.find((i) => i.id === produit.id);
      if (ligne) {
        ligne.stock = produit.stock;
        ligne.quantite = Math.min(ligne.quantite + quantite, produit.stock);
      } else {
        state.items.push({
          id: produit.id,
          titre: produit.titre,
          prix: produit.prix,
          image: produit.images?.[0] ?? "",
          stock: produit.stock,
          quantite: Math.min(quantite, produit.stock),
        });
      }
    },
    changerQuantite(state, action) {
      const { id, quantite } = action.payload;
      const ligne = state.items.find((i) => i.id === id);
      if (!ligne) return;
      ligne.quantite = Math.max(1, Math.min(quantite, ligne.stock));
    },
    retirerDuPanier(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    ajusterStockPanier(state, action) {
      // action.payload : [{ id, stock }]
      const stocks = new Map(action.payload.map((entry) => [entry.id, entry.stock]));
      state.items = state.items
        .map((item) => {
          if (!stocks.has(item.id)) return item;
          const stockDispo = stocks.get(item.id);
          return {
            ...item,
            stock: stockDispo,
            quantite: Math.min(item.quantite, stockDispo),
          };
        })
        .filter((item) => item.stock > 0 && item.quantite > 0);
    },
    retirerPromo(state) {
      state.promo = null;
      state.promoStatut = "idle";
      state.promoErreur = null;
    },
    viderPanier() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifierCodePromo.pending, (state) => {
        state.promoStatut = "loading";
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.fulfilled, (state, action) => {
        state.promoStatut = "succeeded";
        state.promo = action.payload;
        state.promoErreur = null;
      })
      .addCase(verifierCodePromo.rejected, (state, action) => {
        state.promoStatut = "failed";
        state.promoErreur = action.payload ?? action.error.message;
      });
  },
});

export const {
  ajouterAuPanier,
  changerQuantite,
  retirerDuPanier,
  ajusterStockPanier,
  retirerPromo,
  viderPanier,
} = cartSlice.actions;

export default cartSlice.reducer;
