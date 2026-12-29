import { useState } from "react";
import { VILLES_MAROC, validateShipping } from "../../utils/validation";
import { Button, Input, Select } from "../../components/ui";

const CITY_OPTIONS = VILLES_MAROC.map((v) => ({ value: v, label: v }));

export default function ShippingForm({ valeurs, onChange, onSuivant, onRetour }) {
  const [errors, setErrors] = useState({});

  function handleField(e) {
    const { name, value } = e.target;
    onChange({ ...valeurs, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateShipping(valeurs);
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
      <h2>Adresse de livraison</h2>

      <Input
        label="Nom complet"
        name="nomComplet"
        value={valeurs.nomComplet}
        onChange={handleField}
        error={errors.nomComplet}
        required
      />

      <Input
        label="Adresse"
        name="adresse"
        placeholder="Rue, immeuble, appartement..."
        value={valeurs.adresse}
        onChange={handleField}
        error={errors.adresse}
        required
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "var(--space-4)",
        }}
      >
        <Select
          label="Ville"
          name="ville"
          placeholder="Sélectionnez une ville"
          options={CITY_OPTIONS}
          value={valeurs.ville}
          onChange={handleField}
          error={errors.ville}
          required
        />
        <Input
          label="Code postal"
          name="codePostal"
          inputMode="numeric"
          maxLength={5}
          placeholder="20000"
          value={valeurs.codePostal}
          onChange={handleField}
          error={errors.codePostal}
          required
        />
      </div>

      <Input
        label="Téléphone"
        name="telephone"
        type="tel"
        placeholder="06XXXXXXXX"
        value={valeurs.telephone}
        onChange={handleField}
        error={errors.telephone}
        required
      />

      <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
        <Button variant="secondary" onClick={onRetour}>
          Retour
        </Button>
        <Button type="submit">Continuer →</Button>
      </div>
    </form>
  );
}
