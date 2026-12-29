import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

export const PAR_PAGE = 12;

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/categories");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduits = createAsyncThunk(
  "products/fetchProduits",
  async (
    { q, cat, tri, prixMin, prixMax, noteMin, enStock, page = 1 } = {},
    { signal, rejectWithValue }
  ) => {
    const p = new URLSearchParams({ _page: String(page), _limit: String(PAR_PAGE) });
    if (q) p.set("q", q);
    if (cat) p.set("categoryId", cat);
    if (prixMin) p.set("prix_gte", String(Number(prixMin) * 100));
    if (prixMax) p.set("prix_lte", String(Number(prixMax) * 100));
    if (noteMin) p.set("note_gte", String(noteMin));
    if (enStock === "1" || enStock === true) p.set("stock_gte", "1");

    if (tri === "prix_asc") {
      p.set("_sort", "prix");
      p.set("_order", "asc");
    } else if (tri === "prix_desc") {
      p.set("_sort", "prix");
      p.set("_order", "desc");
    } else if (tri === "note") {
      p.set("_sort", "note");
      p.set("_order", "desc");
    } else if (tri === "nouveautes") {
      p.set("_sort", "creeLe");
      p.set("_order", "desc");
    }

    try {
      const { donnees, total } = await requete(`/products?${p}`, { signal });
      return { items: donnees, total };
    } catch (e) {
      if (e.name === "AbortError") throw e;
      return rejectWithValue(e.message);
    }
  }
);

export const fetchHomeProduits = createAsyncThunk(
  "products/fetchHomeProduits",
  async (_, { rejectWithValue }) => {
    try {
      const [mieuxNotesRes, nouveautesRes] = await Promise.all([
        requete("/products?_sort=note&_order=desc&_limit=8"),
        requete("/products?_sort=creeLe&_order=desc&_limit=4"),
      ]);
      return {
        mieuxNotes: mieuxNotesRes.donnees,
        nouveautes: nouveautesRes.donnees,
      };
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const fetchProduitParId = createAsyncThunk(
  "products/fetchProduitParId",
  async (id, { signal, rejectWithValue }) => {
    try {
      const { donnees: produit } = await requete(`/products/${id}`, { signal });
      const { donnees: memeCategorie } = await requete(
        `/products?categoryId=${produit.categoryId}&_limit=6`,
        { signal }
      );
      const similaires = memeCategorie
        .filter((p) => String(p.id) !== String(produit.id))
        .slice(0, 4);
      return { produit, similaires };
    } catch (e) {
      if (e.name === "AbortError") throw e;
      return rejectWithValue(e.message);
    }
  }
);

export const fetchTousProduits = createAsyncThunk(
  "products/fetchTousProduits",
  async (_, { rejectWithValue }) => {
    try {
      const { donnees } = await requete("/products?_sort=id&_order=desc");
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const creerProduit = createAsyncThunk(
  "products/creerProduit",
  async (payload, { rejectWithValue }) => {
    try {
      const nouveau = {
        ...payload,
        note: payload.note ?? 0,
        nbAvis: payload.nbAvis ?? 0,
        creeLe: new Date().toISOString().slice(0, 10),
      };
      const { donnees } = await requete("/products", {
        method: "POST",
        body: JSON.stringify(nouveau),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const modifierProduit = createAsyncThunk(
  "products/modifierProduit",
  async ({ id, changes }, { rejectWithValue }) => {
    try {
      const { donnees } = await requete(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      return donnees;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const supprimerProduit = createAsyncThunk(
  "products/supprimerProduit",
  async (id, { rejectWithValue }) => {
    try {
      await requete(`/products/${id}`, { method: "DELETE" });
      return id;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  statut: "idle",
  erreur: null,
  categories: [],
  categoriesStatut: "idle",
  mieuxNotes: [],
  nouveautes: [],
  homeStatut: "idle",
  homeErreur: null,
  produitCourant: null,
  similaires: [],
  detailStatut: "idle",
  detailErreur: null,
  tousProduits: [],
  adminStatut: "idle",
  adminErreur: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    majStockLocal(state, action) {
      // action.payload: [{ id, stock }]
      const map = new Map(action.payload.map((x) => [Number(x.id), x.stock]));
      state.items.forEach((p) => {
        if (map.has(Number(p.id))) p.stock = map.get(Number(p.id));
      });
      state.tousProduits.forEach((p) => {
        if (map.has(Number(p.id))) p.stock = map.get(Number(p.id));
      });
      if (state.produitCourant && map.has(Number(state.produitCourant.id))) {
        state.produitCourant.stock = map.get(Number(state.produitCourant.id));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Catégories
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatut = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatut = "succeeded";
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categoriesStatut = "failed";
      })
      // Catalogue
      .addCase(fetchProduits.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(fetchProduits.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchProduits.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      // Accueil
      .addCase(fetchHomeProduits.pending, (state) => {
        state.homeStatut = "loading";
        state.homeErreur = null;
      })
      .addCase(fetchHomeProduits.fulfilled, (state, action) => {
        state.homeStatut = "succeeded";
        state.mieuxNotes = action.payload.mieuxNotes;
        state.nouveautes = action.payload.nouveautes;
      })
      .addCase(fetchHomeProduits.rejected, (state, action) => {
        state.homeStatut = "failed";
        state.homeErreur = action.payload ?? action.error.message;
      })
      // Fiche produit
      .addCase(fetchProduitParId.pending, (state) => {
        state.detailStatut = "loading";
        state.detailErreur = null;
        state.produitCourant = null;
        state.similaires = [];
      })
      .addCase(fetchProduitParId.fulfilled, (state, action) => {
        state.detailStatut = "succeeded";
        state.produitCourant = action.payload.produit;
        state.similaires = action.payload.similaires;
      })
      .addCase(fetchProduitParId.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.detailStatut = "failed";
        state.detailErreur = action.payload ?? action.error.message;
      })
      // Admin tous produits
      .addCase(fetchTousProduits.pending, (state) => {
        state.adminStatut = "loading";
        state.adminErreur = null;
      })
      .addCase(fetchTousProduits.fulfilled, (state, action) => {
        state.adminStatut = "succeeded";
        state.tousProduits = action.payload;
      })
      .addCase(fetchTousProduits.rejected, (state, action) => {
        state.adminStatut = "failed";
        state.adminErreur = action.payload ?? action.error.message;
      })
      // CRUD
      .addCase(creerProduit.fulfilled, (state, action) => {
        state.tousProduits.unshift(action.payload);
      })
      .addCase(modifierProduit.fulfilled, (state, action) => {
        const updated = action.payload;
        const updateInList = (list) => {
          const idx = list.findIndex((p) => Number(p.id) === Number(updated.id));
          if (idx !== -1) list[idx] = updated;
        };
        updateInList(state.tousProduits);
        updateInList(state.items);
        if (state.produitCourant && Number(state.produitCourant.id) === Number(updated.id)) {
          state.produitCourant = updated;
        }
      })
      .addCase(supprimerProduit.fulfilled, (state, action) => {
        const id = Number(action.payload);
        state.tousProduits = state.tousProduits.filter((p) => Number(p.id) !== id);
        state.items = state.items.filter((p) => Number(p.id) !== id);
      });
  },
});

export const { majStockLocal } = productsSlice.actions;
export default productsSlice.reducer;
