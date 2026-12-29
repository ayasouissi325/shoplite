export default function StatCard({ titre, valeur, icone, description }) {
  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-md)",
        padding: "var(--space-5)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)", fontWeight: 500 }}>
          {titre}
        </span>
        {icone && <span aria-hidden="true" style={{ fontSize: "1.35rem" }}>{icone}</span>}
      </div>
      <div style={{ fontSize: "var(--font-size-2xl)", fontWeight: 700, color: "var(--color-text)" }}>
        {valeur}
      </div>
      {description && (
        <span style={{ fontSize: "var(--font-size-xs)", color: "var(--color-text-secondary)" }}>
          {description}
        </span>
      )}
    </div>
  );
}
