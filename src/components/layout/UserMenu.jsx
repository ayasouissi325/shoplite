import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import styles from "./Layout.module.css";

export default function UserMenu() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  if (!user) {
    return (
      <Link to="/connexion" className={styles.iconBtn}>
        <span aria-hidden="true">👤</span>
        <span className={styles.hideSmall}>Connexion</span>
      </Link>
    );
  }

  function handleLogout() {
    dispatch(logout());
    dispatch(afficherToast({ type: "info", message: "Vous êtes déconnecté." }));
    setOpen(false);
    navigate("/");
  }

  return (
    <div className={styles.userMenu} ref={ref}>
      <button
        type="button"
        className={styles.iconBtn}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span aria-hidden="true">👤</span>
        <span className={styles.hideSmall}>{user.nom}</span>
      </button>
      {open && (
        <div className={styles.dropdown} role="menu">
          <div className={styles.dropdownHeader}>
            <strong>{user.nom}</strong>
            <div>{user.email}</div>
          </div>
          <Link
            to="/compte"
            role="menuitem"
            className={styles.dropdownItem}
            onClick={() => setOpen(false)}
          >
            Mon compte
          </Link>
          <Link
            to="/compte/commandes"
            role="menuitem"
            className={styles.dropdownItem}
            onClick={() => setOpen(false)}
          >
            Mes commandes
          </Link>
          {user.role === "admin" && (
            <Link
              to="/admin"
              role="menuitem"
              className={styles.dropdownItem}
              onClick={() => setOpen(false)}
            >
              Administration
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            className={`${styles.dropdownItem} ${styles.dropdownDanger}`}
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        </div>
      )}
    </div>
  );
}
