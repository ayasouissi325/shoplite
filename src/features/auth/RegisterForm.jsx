import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register, clearAuthError } from "./authSlice";
import { validateRegister } from "../../utils/validation";
import { Button, Input } from "../../components/ui";

export default function RegisterForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);
  const [values, setValues] = useState({
    nom: "",
    email: "",
    password: "",
    confirmation: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (erreur) dispatch(clearAuthError());
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateRegister(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const result = await dispatch(
      register({
        nom: values.nom,
        email: values.email,
        password: values.password,
      })
    );
    if (register.fulfilled.match(result)) {
      onSucces?.(result.payload);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
    >
      {erreur && (
        <div
          role="alert"
          style={{
            padding: "var(--space-3)",
            borderRadius: "var(--radius-sm)",
            backgroundColor: "var(--color-alert-light)",
            color: "var(--color-alert)",
            fontSize: "var(--font-size-sm)",
            fontWeight: 500,
          }}
        >
          {erreur}
        </div>
      )}

      <Input
        label="Nom complet"
        name="nom"
        autoComplete="name"
        value={values.nom}
        onChange={handleChange}
        error={errors.nom}
        required
      />

      <Input
        label="Adresse email"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      <Input
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="8 caractères minimum"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        required
      />

      <Input
        label="Confirmer le mot de passe"
        name="confirmation"
        type="password"
        autoComplete="new-password"
        value={values.confirmation}
        onChange={handleChange}
        error={errors.confirmation}
        required
      />

      <Button type="submit" fullWidth size="lg" loading={statut === "loading"}>
        Créer mon compte
      </Button>
    </form>
  );
}
