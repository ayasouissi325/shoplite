import { useState, useRef, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { passerCommande, clearOrderError } from "../features/orders/ordersSlice";
import { selectItems } from "../features/cart/cartSelectors";
import { afficherToast } from "../features/ui/uiSlice";
import ShippingForm from "../features/orders/ShippingForm";
import PaymentForm from "../features/orders/PaymentForm";
import OrderReview from "../features/orders/OrderReview";
import CartSummary from "../features/cart/CartSummary";
import { Stepper } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";
import styles from "./Pages.module.css";

const ETAPES = ["Livraison", "Paiement", "Vérification"];

export default function CheckoutPage() {
  useDocumentTitle("Commande");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectItems);
  const user = useSelector((state) => state.auth.user);
  const { submitStatut, submitErreur } = useSelector((state) => state.orders);
  const submittedRef = useRef(false);

  const [etape, setEtape] = useState(0);
  const [adresse, setAdresse] = useState({
    nomComplet: user?.nom ?? "",
    adresse: "",
    ville: "",
    codePostal: "",
    telephone: "",
  });
  const [paiement, setPaiement] = useState({
    mode: "livraison",
    titulaire: "",
    numero: "",
    expiration: "",
    cvv: "",
  });

  useEffect(() => {
    dispatch(clearOrderError());
  }, [dispatch]);

  // Rediriger vers /panier si le panier est vide (hors validation réussie)
  if (items.length === 0 && !submittedRef.current) {
    return <Navigate to="/panier" replace />;
  }

  async function handleConfirmer() {
    if (submitStatut === "loading") return;
    const result = await dispatch(
      passerCommande({
        adresse,
        modePaiement: paiement.mode,
      })
    );
    if (passerCommande.fulfilled.match(result)) {
      submittedRef.current = true;
      dispatch(
        afficherToast({
          type: "succes",
          message: `Commande #${result.payload.id} confirmée !`,
        })
      );
      navigate(`/commande/confirmation/${result.payload.id}`, { replace: true });
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-5)" }}>Finaliser ma commande</h1>
      <Stepper etapes={ETAPES} etapeCourante={etape} />

      <div className={styles.checkoutGrid}>
        <div className={styles.cardBox}>
          {etape === 0 && (
            <ShippingForm
              valeurs={adresse}
              onChange={setAdresse}
              onSuivant={() => setEtape(1)}
              onRetour={() => navigate("/panier")}
            />
          )}
          {etape === 1 && (
            <PaymentForm
              valeurs={paiement}
              onChange={setPaiement}
              onSuivant={() => setEtape(2)}
              onRetour={() => setEtape(0)}
            />
          )}
          {etape === 2 && (
            <OrderReview
              adresse={adresse}
              modePaiement={paiement.mode}
              erreur={submitErreur}
              loading={submitStatut === "loading"}
              onRetour={() => setEtape(1)}
              onConfirmer={handleConfirmer}
            />
          )}
        </div>

        <CartSummary afficherBouton={false} afficherPromo={false} />
      </div>
    </div>
  );
}
