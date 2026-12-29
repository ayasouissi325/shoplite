import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

export default function LoginPage() {
  useDocumentTitle("Connexion");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search ?? ""}`
    : "/";

  function handleSucces() {
    navigate(from, { replace: true });
  }

  return (
    <div className={styles.authWrap}>
      <h1>Connexion</h1>
      <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
        Connectez-vous pour passer commande et suivre votre historique.
      </p>

      <LoginForm onSucces={handleSucces} />

      <div className={styles.demoAccounts}>
        <strong>Comptes de test :</strong>
        <span>Client : salma@exemple.ma / client1234</span>
        <span>Admin : admin@shoplite.ma / admin1234</span>
      </div>

      <p style={{ fontSize: "var(--font-size-sm)", textAlign: "center" }}>
        Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
      </p>
    </div>
  );
}
