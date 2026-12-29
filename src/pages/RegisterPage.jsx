import { Link, useNavigate } from "react-router-dom";
import RegisterForm from "../features/auth/RegisterForm";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function RegisterPage() {
  useDocumentTitle("Inscription");
  const navigate = useNavigate();

  return (
    <div className={styles.authWrap}>
      <h1>Inscription</h1>
      <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
        Créez votre compte ShopLite gratuitement.
      </p>

      <RegisterForm onSucces={() => navigate("/")} />

      <p style={{ fontSize: "var(--font-size-sm)", textAlign: "center" }}>
        Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
      </p>
    </div>
  );
}
