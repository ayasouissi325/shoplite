import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { requete } from "../../app/api";

function sanitizeUser(user) {
  if (!user) return null;
  const { id, nom, email, role } = user;
  return { id, nom, email, role };
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const normalizedEmail = String(email ?? "").trim().toLowerCase();
      const { donnees } = await requete(
        `/users?email=${encodeURIComponent(normalizedEmail)}`
      );
      const user = Array.isArray(donnees) ? donnees[0] : null;
      // Simulation pédagogique (json-server ne hache pas les mots de passe)
      if (!user || user.password !== password) {
        return rejectWithValue("Email ou mot de passe incorrect");
      }
      return sanitizeUser(user);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ nom, email, password }, { rejectWithValue }) => {
    try {
      const normalizedEmail = String(email ?? "").trim().toLowerCase();
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(normalizedEmail)}`
      );
      if (Array.isArray(existants) && existants.length > 0) {
        return rejectWithValue("Un compte existe déjà avec cet email.");
      }
      const { donnees: cree } = await requete("/users", {
        method: "POST",
        body: JSON.stringify({
          nom: nom.trim(),
          email: normalizedEmail,
          password,
          role: "client",
        }),
      });
      return sanitizeUser(cree);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async ({ id, nom, email }, { rejectWithValue }) => {
    try {
      const normalizedEmail = String(email ?? "").trim().toLowerCase();
      const { donnees: existants } = await requete(
        `/users?email=${encodeURIComponent(normalizedEmail)}`
      );
      const conflit = existants.find((u) => Number(u.id) !== Number(id));
      if (conflit) {
        return rejectWithValue("Cet email est déjà utilisé par un autre compte.");
      }
      const { donnees } = await requete(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ nom: nom.trim(), email: normalizedEmail }),
      });
      return sanitizeUser(donnees);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

const initialState = {
  user: null,
  statut: "idle",
  erreur: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.statut = "idle";
      state.erreur = null;
    },
    clearAuthError(state) {
      state.erreur = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
        state.erreur = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
        state.erreur = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      })
      .addCase(updateProfile.pending, (state) => {
        state.statut = "loading";
        state.erreur = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.statut = "succeeded";
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.statut = "failed";
        state.erreur = action.payload ?? action.error.message;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
