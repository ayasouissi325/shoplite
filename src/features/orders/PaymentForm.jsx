import { useState } from "react";
import { validatePayment } from "../../utils/validation";
import { Button, Input } from "../../components/ui";

export default function PaymentForm({ valeurs, onChange, onSuivant, onRetour }) {
  const [errors, setErrors] = useState({});

  function handleField(e) {
    const { name, value } = e.target;
    onChange({ ...valeurs, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleModeChange(mode) {
    onChange({ ...valeurs, mode });
    setErrors({});
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validatePayment(valeurs);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSuivant();
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
    >
      <h2>Mode de paiement</h2>

      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-4)",
            border: `2px solid ${
              valeurs.mode === "livraison" ? "var(--color-primary)" : "var(--color-border-subtle)"
            }`,
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
            backgroundColor:
              valeurs.mode === "livraison" ? "var(--color-primary-light)" : "var(--color-bg)",
          }}
        >
          <input
            type="radio"
            name="mode"
            checked={valeurs.mode === "livraison"}
            onChange={() => handleModeChange("livraison")}
          />
          <div>
            <strong>Paiement à la livraison</strong>
            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
              Réglez en espèces à la réception de votre colis.
            </div>
          </div>
        </label>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-4)",
            border: `2px solid ${
              valeurs.mode === "carte" ? "var(--color-primary)" : "var(--color-border-subtle)"
            }`,
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
            backgroundColor:
              valeurs.mode === "carte" ? "var(--color-primary-light)" : "var(--color-bg)",
          }}
        >
          <input
            type="radio"
            name="mode"
            checked={valeurs.mode === "carte"}
            onChange={() => handleModeChange("carte")}
          />
          <div>
            <strong>Carte bancaire (simulation)</strong>
            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
              Numéro validé par l’algorithme de Luhn, jamais envoyé ni stocké.
            </div>
          </div>
        </label>
      </div>

      {valeurs.mode === "carte" && (
        <div
          style={{
            padding: "var(--space-4)",
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-md)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-3)",
          }}
        >
          <Input
            label="Titulaire de la carte"
            name="titulaire"
            placeholder="Salma Bennani"
            value={valeurs.titulaire}
            onChange={handleField}
            error={errors.titulaire}
            required
          />
          <Input
            label="Numéro de carte"
            name="numero"
            inputMode="numeric"
            placeholder="4532 0151 1283 0366"
            hint="Astuce test Luhn : 4532015112830366"
            value={valeurs.numero}
            onChange={handleField}
            error={errors.numero}
            required
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "var(--space-3)",
            }}
          >
            <Input
              label="Expiration (MM/AA)"
              name="expiration"
              placeholder="12/28"
              maxLength={5}
              value={valeurs.expiration}
              onChange={handleField}
              error={errors.expiration}
              required
            />
            <Input
              label="CVV"
              name="cvv"
              inputMode="numeric"
              placeholder="123"
              maxLength={3}
              value={valeurs.cvv}
              onChange={handleField}
              error={errors.cvv}
              required
            />
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
        <Button variant="secondary" onClick={onRetour}>
          ← Retour
        </Button>
        <Button type="submit">Continuer →</Button>
      </div>
    </form>
  );
}
