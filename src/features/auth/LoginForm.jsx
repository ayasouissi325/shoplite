import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, clearAuthError } from "./authSlice";
import { Button, Input } from "../../components/ui";
import { isValidEmail } from "../../utils/validation";

export default function LoginForm({ onSucces }) {
  const dispatch = useDispatch();
  const { statut, erreur } = useSelector((state) => state.auth);
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (erreur) dispatch(clearAuthError());
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(values.email)) nextErrors.email = "Email invalide.";
    if (!values.password) nextErrors.password = "Mot de passe requis.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const result = await dispatch(login(values));
    if (login.fulfilled.match(result)) {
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
        label="Adresse email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="exemple@shoplite.ma"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      <Input
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        required
      />

      <Button type="submit" fullWidth size="lg" loading={statut === "loading"}>
        Se connecter
      </Button>
    </form>
  );
}
