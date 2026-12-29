const formatter = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("fr-MA", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("fr-MA", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/**
 * Formate un montant stocké en centimes (entier) en dirhams marocains.
 * Exemple : 24900 -> "249,00 MAD"
 */
export function formatPrix(centimes) {
  const safeValue = Number.isFinite(Number(centimes)) ? Number(centimes) : 0;
  return formatter.format(safeValue / 100).replace(/\u00a0/g, " ");
}

/**
 * Formate une date ISO en français (Maroc).
 */
export function formatDate(isoString, withTime = false) {
  if (!isoString) return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  return (withTime ? dateTimeFormatter : dateFormatter).format(date);
}

/**
 * Convertit une saisie en dirhams ("249,90" ou "249.90") en centimes entiers.
 */
export function parseMadToCentimes(rawValue) {
  const normalized = String(rawValue ?? "")
    .trim()
    .replace(/\s+/g, "")
    .replace(",", ".");
  if (!normalized || !/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return NaN;
  }
  return Math.round(Number(normalized) * 100);
}

/**
 * Convertit des centimes en chaîne MAD éditable ("249,90").
 */
export function centimesToMadInput(centimes) {
  if (!Number.isFinite(Number(centimes))) return "";
  return (Number(centimes) / 100).toFixed(2).replace(".", ",");
}
