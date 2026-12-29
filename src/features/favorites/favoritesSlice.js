import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavori(state, action) {
      const produit = action.payload;
      if (!produit) return;
      const idx = state.items.findIndex((i) => i.id === produit.id);
      if (idx !== -1) {
        state.items.splice(idx, 1);
      } else {
        state.items.push({
          id: produit.id,
          titre: produit.titre,
          prix: produit.prix,
          stock: produit.stock,
          note: produit.note,
          nbAvis: produit.nbAvis,
          images: produit.images ?? [],
          categoryId: produit.categoryId,
        });
      }
    },
    retirerFavori(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    viderFavoris() {
      return initialState;
    },
  },
});

export const { toggleFavori, retirerFavori, viderFavoris } = favoritesSlice.actions;
export default favoritesSlice.reducer;
