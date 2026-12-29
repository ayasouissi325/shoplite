import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  toasts: [],
  cartDrawerOpen: false,
  filtersDrawerOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    afficherToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ type = "info", message, duree = 3000 }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
            duree,
          },
        };
      },
    },
    supprimerToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    ouvrirPanier(state) {
      state.cartDrawerOpen = true;
    },
    fermerPanier(state) {
      state.cartDrawerOpen = false;
    },
    ouvrirFiltres(state) {
      state.filtersDrawerOpen = true;
    },
    fermerFiltres(state) {
      state.filtersDrawerOpen = false;
    },
  },
});

export const {
  afficherToast,
  supprimerToast,
  ouvrirPanier,
  fermerPanier,
  ouvrirFiltres,
  fermerFiltres,
} = uiSlice.actions;

export default uiSlice.reducer;
