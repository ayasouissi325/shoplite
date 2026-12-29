import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { afficherToast } from "../ui/uiSlice";

export function ProtectedRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  return children;
}

export function AdminRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (user && user.role !== "admin") {
      dispatch(
        afficherToast({
          type: "erreur",
          message: "Accès réservé aux administrateurs.",
        })
      );
    }
  }, [user, dispatch]);

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
