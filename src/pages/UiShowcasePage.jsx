import { useState } from "react";
import {
  Badge,
  Button,
  ConfirmDialog,
  EmptyState,
  ErrorMessage,
  Input,
  Modal,
  Pagination,
  Price,
  QuantitySelector,
  RatingStars,
  Select,
  Skeleton,
  Spinner,
  Stepper,
} from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";

export default function UiShowcasePage() {
  useDocumentTitle("UI Kit");
  const [qty, setQty] = useState(2);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [text, setText] = useState("");
  const [selectVal, setSelectVal] = useState("a");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
      <div>
        <h1>Bibliothèque UI (/dev/ui)</h1>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Composants génériques sans Redux ni routeur — SL-102.
        </p>
      </div>

      <section>
        <h2>Button</h2>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--space-3)" }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section style={{ maxWidth: 420, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2>Input & Select</h2>
        <Input label="Champ normal" value={text} onChange={(e) => setText(e.target.value)} placeholder="Saisir..." />
        <Input label="Champ en erreur" value="0123" onChange={() => {}} error="Numéro invalide (format : 06XXXXXXXX)" />
        <Select
          label="Sélection"
          value={selectVal}
          onChange={(e) => setSelectVal(e.target.value)}
          options={[
            { value: "a", label: "Option A" },
            { value: "b", label: "Option B" },
          ]}
        />
      </section>

      <section>
        <h2>QuantitySelector, Price, RatingStars, Badge</h2>
        <div style={{ display: "flex", gap: "var(--space-6)", alignItems: "center", flexWrap: "wrap", marginTop: "var(--space-3)" }}>
          <QuantitySelector value={qty} min={1} max={5} onChange={setQty} />
          <Price centimes={24900} size="lg" />
          <Price centimes={34900} barre />
          <RatingStars note={4.5} nbAvis={12} showValue />
          <Badge color="primary">Primary</Badge>
          <Badge color="alert">Rupture</Badge>
          <Badge color="success">Livrée</Badge>
          <Badge color="warning">En attente</Badge>
        </div>
      </section>

      <section>
        <h2>Modal & ConfirmDialog</h2>
        <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-3)" }}>
          <Button onClick={() => setModalOpen(true)}>Ouvrir Modal</Button>
          <Button variant="danger" onClick={() => setConfirmOpen(true)}>
            Ouvrir ConfirmDialog
          </Button>
        </div>
        <Modal ouverte={modalOpen} titre="Exemple de modale" onFermer={() => setModalOpen(false)}>
          <p>Cette modale se ferme avec Échap ou en cliquant à l'extérieur.</p>
        </Modal>
        <ConfirmDialog
          ouverte={confirmOpen}
          message="Voulez-vous vraiment supprimer cet élément ?"
          onConfirmer={() => setConfirmOpen(false)}
          onAnnuler={() => setConfirmOpen(false)}
        />
      </section>

      <section>
        <h2>Stepper & Pagination</h2>
        <Stepper etapes={["Livraison", "Paiement", "Vérification"]} etapeCourante={1} />
        <Pagination page={page} totalPages={5} onChange={setPage} />
      </section>

      <section>
        <h2>Spinner, Skeleton, EmptyState, ErrorMessage</h2>
        <div style={{ display: "grid", gap: "var(--space-4)", marginTop: "var(--space-3)" }}>
          <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
            <Spinner taille="sm" />
            <Spinner taille="md" />
            <Spinner taille="lg" />
          </div>
          <div style={{ maxWidth: 240 }}>
            <Skeleton forme="card" />
          </div>
          <EmptyState icon="📦" titre="Liste vide" message="Aucun élément à afficher." />
          <ErrorMessage message="Impossible de charger les données." onRetry={() => {}} />
        </div>
      </section>
    </div>
  );
}
