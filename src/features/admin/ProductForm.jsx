import { useState, useEffect } from "react";
import { centimesToMadInput, parseMadToCentimes } from "../../utils/formatPrix";
import { Button, Input, Select } from "../../components/ui";

export default function ProductForm({ initial, categories = [], loading = false, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    titre: "",
    description: "",
    categoryId: "",
    prixMad: "",
    stock: "0",
    imageUrl: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setValues({
        titre: initial.titre ?? "",
        description: initial.description ?? "",
        categoryId: String(initial.categoryId ?? ""),
        prixMad: centimesToMadInput(initial.prix),
        stock: String(initial.stock ?? 0),
        imageUrl: initial.images?.[0] ?? "",
      });
    } else if (categories.length > 0) {
      setValues((prev) => ({
        ...prev,
        categoryId: prev.categoryId || String(categories[0].id),
      }));
    }
  }, [initial, categories]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    const prixCentimes = parseMadToCentimes(values.prixMad);
    const stockNum = Number(values.stock);

    if (!values.titre.trim()) {
      nextErrors.titre = "Le titre est obligatoire.";
    }
    if (!values.categoryId) {
      nextErrors.categoryId = "Choisissez une catégorie.";
    }
    if (Number.isNaN(prixCentimes) || prixCentimes <= 0) {
      nextErrors.prixMad = "Le prix en MAD doit être un nombre supérieur à 0 (ex : 249,90).";
    }
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      nextErrors.stock = "Le stock doit être un entier ≥ 0.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const image =
      values.imageUrl.trim() ||
      initial?.images?.[0] ||
      `https://picsum.photos/seed/shoplite-${Date.now()}/600/600`;

    onSubmit?.({
      titre: values.titre.trim(),
      description: values.description.trim() || "Création artisanale ShopLite.",
      categoryId: Number(values.categoryId),
      prix: prixCentimes,
      stock: stockNum,
      images: initial?.images?.length > 1
        ? [image, ...initial.images.slice(1)]
        : [image],
    });
  }

  const catOptions = categories.map((c) => ({ value: String(c.id), label: c.nom }));

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        maxWidth: 640,
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
        backgroundColor: "var(--color-surface)",
        padding: "var(--space-6)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--color-border-subtle)",
      }}
    >
      <Input
        label="Titre du produit"
        name="titre"
        value={values.titre}
        onChange={handleChange}
        error={errors.titre}
        required
      />

      <Select
        label="Catégorie"
        name="categoryId"
        options={catOptions}
        value={values.categoryId}
        onChange={handleChange}
        error={errors.categoryId}
        required
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "var(--space-4)",
        }}
      >
        <Input
          label="Prix (MAD)"
          name="prixMad"
          placeholder="249,90"
          hint="Saisir en dirhams — converti en centimes avant l'envoi."
          value={values.prixMad}
          onChange={handleChange}
          error={errors.prixMad}
          required
        />
        <Input
          label="Stock"
          name="stock"
          type="number"
          min="0"
          step="1"
          value={values.stock}
          onChange={handleChange}
          error={errors.stock}
          required
        />
      </div>

      <Input
        label="URL de l'image principale"
        name="imageUrl"
        placeholder="https://picsum.photos/seed/.../600/600"
        hint="Laisser vide pour générer une image par défaut."
        value={values.imageUrl}
        onChange={handleChange}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        <label htmlFor="prod-desc" style={{ fontSize: "var(--font-size-sm)", fontWeight: 500 }}>
          Description
        </label>
        <textarea
          id="prod-desc"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          style={{
            padding: "var(--space-3)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-sm)",
            resize: "vertical",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end" }}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Annuler
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {initial ? "Enregistrer les modifications" : "Créer le produit"}
        </Button>
      </div>
    </form>
  );
}
