import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, updateProfile } from "../features/auth/authSlice";
import { afficherToast } from "../features/ui/uiSlice";
import { isValidEmail } from "../utils/validation";
import { Badge, Button, Input } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function AccountPage() {
  useDocumentTitle("Mon compte");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, statut, erreur } = useSelector((state) => state.auth);
  const [values, setValues] = useState({
    nom: user?.nom ?? "",
    email: user?.email ?? "",
  });
  const [errors, setErrors] = useState({});

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!values.nom.trim() || values.nom.trim().length < 2) {
      nextErrors.nom = "Nom invalide (2 caractères min.).";
    }
    if (!isValidEmail(values.email)) {
      nextErrors.email = "Adresse email invalide.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const result = await dispatch(
      updateProfile({ id: user.id, nom: values.nom, email: values.email })
    );
    if (updateProfile.fulfilled.match(result)) {
      dispatch(afficherToast({ type: "succes", message: "Profil mis à jour." }));
    }
  }

  function handleLogout() {
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    navigate("/");
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <h1>Mon compte</h1>
        <Badge color={user?.role === "admin" ? "alert" : "primary"}>
          {user?.role === "admin" ? "Administrateur" : "Client"}
        </Badge>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={styles.cardBox}
        style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
      >
        <h2>Informations personnelles</h2>
        {erreur && (
          <p role="alert" style={{ color: "var(--color-alert)", fontSize: "var(--font-size-sm)" }}>
            {erreur}
          </p>
        )}
        <Input
          label="Nom complet"
          name="nom"
          value={values.nom}
          onChange={(e) => setValues((v) => ({ ...v, nom: e.target.value }))}
          error={errors.nom}
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          error={errors.email}
          required
        />
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
          <Button type="submit" loading={statut === "loading"}>
            Enregistrer
          </Button>
          <Link to="/compte/commandes">
            <Button variant="secondary">Mes commandes</Button>
          </Link>
        </div>
      </form>

      <div>
        <Button variant="danger" onClick={handleLogout}>
          Déconnexion
        </Button>
      </div>
    </div>
  );
}
